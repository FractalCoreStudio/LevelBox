#include "LevelBoxWorld.h"
#include "AIController.h"
#include "NavigationSystem.h"
#include "Engine/World.h"
#include "Components/CapsuleComponent.h"
#include "GameFramework/Character.h"
#include "GameFramework/CharacterMovementComponent.h"
#include "Components/HierarchicalInstancedStaticMeshComponent.h"
#include "Components/InstancedStaticMeshComponent.h"
#include "Components/SplineComponent.h"
#include "Engine/StaticMeshSocket.h"
#include "JsonObjectConverter.h"
#include "Materials/MaterialInterface.h"
#include "Misc/Base64.h"
#include "Misc/FileHelper.h"
#include "Modules/ModuleManager.h"
#include "PCGComponent.h"
#include "PCGGraph.h"
#include "ProceduralMeshComponent.h"
#include "UObject/ConstructorHelpers.h"

IMPLEMENT_MODULE(FDefaultModuleImpl, LevelBox)

namespace
{
    const FName GeneratedTag(TEXT("LevelBoxGenerated"));

    template<class T> void ClearGenerated(AActor* Owner)
    {
        TArray<T*> Existing;
        Owner->GetComponents<T>(Existing);
        for (T* Comp : Existing)
        {
            if (!Comp->ComponentHasTag(GeneratedTag)) continue;
            Comp->Modify();
            Owner->RemoveInstanceComponent(Comp);
            Comp->DestroyComponent();
        }
    }

    template<class T> T* NewPart(ALevelBoxWorld* Owner)
    {
        T* Part = NewObject<T>(Owner, NAME_None, RF_Transactional);
        Part->ComponentTags.Add(GeneratedTag);
        Part->SetupAttachment(Owner->GetRootComponent());
        Part->SetMobility(Owner->GetRootComponent()->Mobility);
        Owner->AddInstanceComponent(Part);
        return Part;
    }

    struct FDecodedLayer
    {
        TArray<FVector> Vertices;
        TArray<FVector> Normals;
        TArray<FColor> Colors;
        TArray<int32> Indices;

        bool Read(const FString& Buffer)
        {
            TArray<uint8> Bytes;
            if (!FBase64::Decode(Buffer, Bytes) || Bytes.IsEmpty() || Bytes.Num()%48 != 0) return false;
            for (int32 i=0; i<Bytes.Num(); i+=16)
            {
                float XYZ[3];
                FMemory::Memcpy(XYZ, Bytes.GetData()+i, 12);
                FVector V(XYZ[0], XYZ[1], XYZ[2]);
                if (V.ContainsNaN() || V.GetAbsMax()>1.e8) return false;
                Vertices.Add(V);
                Colors.Emplace(Bytes[i+12], Bytes[i+13], Bytes[i+14], Bytes[i+15]);
            }
            for (int32 i=0; i<Vertices.Num(); i+=3)
            {
                FVector N = FVector::CrossProduct(Vertices[i+2]-Vertices[i], Vertices[i+1]-Vertices[i]).GetSafeNormal();
                for (int32 j=0; j<3; ++j)
                {
                    Indices.Add(i+j);
                    Normals.Add(N);
                }
            }
            return true;
        }
    };
}

ALevelBoxWorld::ALevelBoxWorld()
{
    PrimaryActorTick.bCanEverTick = false;
    Ground = CreateDefaultSubobject<UProceduralMeshComponent>(TEXT("LevelBoxSurfaces"));
    SetRootComponent(Ground);
    Ground->bUseComplexAsSimpleCollision = true;
    Generator = CreateDefaultSubobject<UPCGComponent>(TEXT("LevelBoxPCG"));
    Generator->GenerationTrigger = EPCGComponentGenerationTrigger::GenerateOnDemand;
    static ConstructorHelpers::FObjectFinder<UStaticMesh> Cube(TEXT("/Engine/BasicShapes/Cube.Cube"));
    if (Cube.Succeeded()) Placeholder = Cube.Object;
}

void ALevelBoxWorld::ImportLevelBox()
{
    FString Text;
    FLevelBoxDocument Doc;
    if (!FFileHelper::LoadFileToString(Text,*SourceFile.FilePath) ||
        !FJsonObjectConverter::JsonObjectStringToUStruct(Text,&Doc,0,0) ||
        Doc.Format != TEXT("levelbox-ue-1") || Doc.Surfaces.IsEmpty())
    {
        Status = TEXT("Choose a Level Box Unreal export (.levelbox.ue.json).");
        return;
    }
    TArray<FDecodedLayer> Layers;
    for (const FLevelBoxSurface& S : Doc.Surfaces)
    {
        if (!Layers.AddDefaulted_GetRef().Read(S.Buffer) ||
            (!S.UVs.IsEmpty() && S.UVs.Num()!=Layers.Last().Vertices.Num()))
        {
            Status = TEXT("Invalid surface data. Existing scene retained.");
            return;
        }
    }
    for (const FLevelBoxRoute& R : Doc.Routes)
    {
        if (R.Kind == FName(TEXT("river")) &&
            (R.PointWidths.Num() != R.Points.Num() ||
             R.PointWidths.ContainsByPredicate([](float Width){return !FMath::IsFinite(Width) || Width <= 0.f;})))
        {
            Status = TEXT("Each river spline point needs a positive width.");
            return;
        }
        if (R.Points.Num()<2 || R.Points.ContainsByPredicate([](const FVector& P){return P.ContainsNaN();}))
        {
            Status = TEXT("Invalid spline data.");
            return;
        }
    }

    Modify();
    Ground->Modify();
    Ground->ClearAllMeshSections();
    for (int32 i=0; i<Layers.Num(); ++i)
    {
        FDecodedLayer& Data = Layers[i];
        const FName Layer = Doc.Surfaces[i].Layer;
        const FLevelBoxSurface& Section = Doc.Surfaces[i];
        Ground->CreateMeshSection(i,Data.Vertices,Data.Indices,Data.Normals,Section.UVs,
            Data.Colors,TArray<FProcMeshTangent>(),SurfaceCollision && Layer != TEXT("water"));
        FName Key=Section.MaterialKey.IsNone()?Layer:Section.MaterialKey;
        if (!SurfaceMaterials.Contains(Key)) SurfaceMaterials.Add(Key,SurfaceMaterials.FindRef(Layer));
        Ground->SetMaterial(i,SurfaceMaterials.FindRef(Key).Get());
    }
    Characters = MoveTemp(Doc.Characters);
    for (const FLevelBoxCharacter& Profile : Characters) CharacterClasses.FindOrAdd(Profile.Avatar);
    Quests = MoveTemp(Doc.Quests);
    Sockets = MoveTemp(Doc.Sockets);
    Routes = MoveTemp(Doc.Routes);
    for (const FLevelBoxSocket& S : Sockets) Rules.FindOrAdd(S.Slot);
    Splines.Reset();
    ClearGenerated<USplineComponent>(this);
    for (const FLevelBoxRoute& Route : Routes)
    {
        USplineComponent* Spline = NewPart<USplineComponent>(this);
        Spline->ComponentTags.Add(Route.Kind);
        if (!Route.RouteId.IsEmpty()) Spline->ComponentTags.Add(FName(*Route.RouteId));
        Spline->SetSplinePoints(Route.Points,ESplineCoordinateSpace::Local,false);
        for (int32 i=0;i<Route.Points.Num();++i)
            Spline->SetSplinePointType(i,ESplinePointType::Linear,false);
        Spline->UpdateSpline();
        Spline->RegisterComponent();
        Splines.Add(Spline);
    }
    RebuildInstances();
}

FTransform ALevelBoxWorld::AdjustPlacement_Implementation(const FLevelBoxSocket&,const FTransform& Local) const
{
    return Local;
}

TArray<FTransform> ALevelBoxWorld::FindSocketTransforms(FName Slot) const
{
    TArray<FTransform> Result;
    for (const FLevelBoxSocket& S : Sockets)
        if (S.Slot==Slot) Result.Add(FTransform(FRotator(0,S.Yaw,0),S.Position)*GetActorTransform());
    return Result;
}

TArray<FTransform> ALevelBoxWorld::QuestLocations(const FString& QuestId) const
{
    TArray<FTransform> Results;
    for (const FLevelBoxQuest& Quest : Quests)
    {
        if (Quest.QuestId != QuestId) continue;
        for (const FString& Id : Quest.Steps)
        {
            for (const FLevelBoxSocket& S : Sockets)
            {
                if (S.ObjectId == Id && S.SocketName == TEXT("Base"))
                {
                    Results.Add(FTransform(FRotator(0,S.Yaw,0),S.Position)*GetActorTransform());
                    break;
                }
            }
        }
    }
    return Results;
}

void ALevelBoxWorld::CheckInstances()
{
    TMap<FSoftObjectPath, int32> Balance;
    for (const FLevelBoxPoint& Point : Points)
    {
        if (!Point.Mesh.IsNull()) ++Balance.FindOrAdd(Point.Mesh.ToSoftObjectPath());
    }

    TArray<UInstancedStaticMeshComponent*> Components;
    GetComponents<UInstancedStaticMeshComponent>(Components);
    TSet<FSoftObjectPath> Meshes;
    int32 Total = 0;
    for (UInstancedStaticMeshComponent* Component : Components)
    {
        if (!Component->GetStaticMesh() || !Component->GetInstanceCount()) continue;
        const FSoftObjectPath Path(Component->GetStaticMesh());
        Meshes.Add(Path);
        Total += Component->GetInstanceCount();
        Balance.FindOrAdd(Path) -= Component->GetInstanceCount();
    }
    int32 Missing = 0, Extra = 0;
    for (const auto& Pair : Balance)
    {
        Missing += FMath::Max(0, Pair.Value);
        Extra += FMath::Max(0, -Pair.Value);
    }
    Status = FString::Printf(TEXT("%d instances, %d meshes, %d ISM/HISM components. Missing %d, extra %d."),
        Total, Meshes.Num(), Components.Num(), Missing, Extra);
}

void ALevelBoxWorld::RebuildInstances()
{
    Modify();
    ClearGenerated<UHierarchicalInstancedStaticMeshComponent>(this);
    Points.Reset(Sockets.Num());
    TMap<FSoftObjectPath,UStaticMesh*> Loaded;
    TMap<UStaticMesh*,TArray<FTransform>> Batches;
    for (const FLevelBoxSocket& S : Sockets)
    {
        const FLevelBoxRule& Rule = Rules.FindOrAdd(S.Slot);
        if (Rule.Hidden) continue;
        UStaticMesh* Mesh = nullptr;
        const auto* Override = S.SocketName == TEXT("Base") ? ObjectOverrides.Find(S.ObjectId) : nullptr;
        if (Override && !Override->IsNull())
        {
            const FSoftObjectPath Path = Override->ToSoftObjectPath();
            if (!Loaded.Contains(Path)) Loaded.Add(Path,Override->LoadSynchronous());
            Mesh = Loaded.FindRef(Path);
        }
        else if (!Rule.Variants.IsEmpty())
        {
            const uint32 Variant = (uint32(S.Seed)^uint32(VariantSeed)) % uint32(Rule.Variants.Num());
            const TSoftObjectPtr<UStaticMesh>& Asset = Rule.Variants[Variant];
            FSoftObjectPath Path = Asset.ToSoftObjectPath();
            if (!Loaded.Contains(Path)) Loaded.Add(Path,Asset.LoadSynchronous());
            Mesh = Loaded.FindRef(Path);
        }
        const bool Fallback = !Mesh && S.SocketName==TEXT("Base");
        if (Fallback) Mesh=Placeholder.Get();
        FVector Scale=FVector::OneVector, Pivot=FVector::ZeroVector;
        FQuat SocketRotation=FQuat::Identity;
        if (Mesh)
        {
            const FBox Bounds=Mesh->GetBoundingBox();
            Pivot=Bounds.GetCenter();
            Pivot.Z=Bounds.Min.Z;
            if ((Rule.FitBox || Fallback) && S.Size.GetMin()>0)
                Scale=S.Size/Bounds.GetSize().ComponentMax(FVector(0.01));
            if (!Rule.MeshSocket.IsNone())
            {
                if (const UStaticMeshSocket* Anchor=Mesh->FindSocket(Rule.MeshSocket))
                {
                    Pivot=Anchor->RelativeLocation;
                    SocketRotation=Anchor->RelativeRotation.Quaternion();
                }
            }
        }
        const FTransform AnchorToActor = Rule.Adjustment*FTransform(FRotator(0,S.Yaw,0),S.Position);
        FTransform Pose(AnchorToActor.GetRotation()*SocketRotation.Inverse(),
            AnchorToActor.GetLocation(),Scale*AnchorToActor.GetScale3D());
        Pose.AddToTranslation(-Pose.TransformVector(Pivot));

        FLevelBoxPoint& Point=Points.AddDefaulted_GetRef();
        Point.Source=S;
        Point.Local=AdjustPlacement(S,Pose);
        Point.Mesh=Mesh;
        Point.ManagedByPCG=Rule.UsePCG && PlacementGraph!=nullptr;
        if (Mesh && !Point.ManagedByPCG) Batches.FindOrAdd(Mesh).Add(Point.Local);
    }
    for (auto& Pair : Batches)
    {
        auto* ISM=NewPart<UHierarchicalInstancedStaticMeshComponent>(this);
        ISM->SetStaticMesh(Pair.Key);
        ISM->SetCanEverAffectNavigation(false);
        ISM->AddInstances(Pair.Value,false,false,false);
        ISM->RegisterComponent();
    }
    Generator->Modify();
    Generator->CleanupLocalImmediate(true, true);
    Generator->SetGraph(PlacementGraph.Get());
    if (PlacementGraph) Generator->GenerateLocal(true);
    Status=FString::Printf(TEXT("%d splines, %d sockets, %d mesh batches"),Splines.Num(),Points.Num(),Batches.Num());
    OnLevelBoxRebuilt();
    MarkPackageDirty();
}


int32 ALevelBoxWorld::SpawnResidents()
{
    UWorld* World = GetWorld();
    if (!World || !World->IsGameWorld() || !HasAuthority()) return 0;
    UNavigationSystemV1* Nav = FNavigationSystem::GetCurrent<UNavigationSystemV1>(World);
    if (!Nav) return 0;

    TMap<FName,UClass*> Loaded;
    int32 Count = 0;
    for (const FLevelBoxCharacter& Profile : Characters)
    {
        if (!Profile.Enabled || !Profile.HasSpawn || Profile.CharacterId.IsEmpty() ||
            IsValid(Residents.FindRef(Profile.CharacterId).Get())) continue;
        // Only use the project owner's explicit palette. Never load a class path from a JSON file.
        const TSoftClassPtr<ACharacter>* Entry = CharacterClasses.Find(Profile.Avatar);
        if (!Entry || Entry->IsNull()) continue;
        if (!Loaded.Contains(Profile.Avatar)) Loaded.Add(Profile.Avatar, Entry->LoadSynchronous());
        UClass* Type = Loaded.FindRef(Profile.Avatar);
        if (!Type || Type->HasAnyClassFlags(CLASS_Abstract)) continue;
        FNavLocation Floor;
        if (!Nav->ProjectPointToNavigation(GetActorTransform().TransformPosition(Profile.Spawn), Floor,
            FVector(150,150,180))) continue;
        const ACharacter* Template = Type->GetDefaultObject<ACharacter>();
        const FVector Location = Floor.Location + FVector(0,0,Template->GetCapsuleComponent()->GetScaledCapsuleHalfHeight()+2.f);
        FActorSpawnParameters Options;
        Options.Owner = this;
        Options.SpawnCollisionHandlingOverride = ESpawnActorCollisionHandlingMethod::AdjustIfPossibleButDontSpawnIfColliding;
        ACharacter* Actor = World->SpawnActor<ACharacter>(Type,Location,GetActorRotation(),Options);
        if (!IsValid(Actor)) continue;
        Residents.Add(Profile.CharacterId,Actor);
        Actor->GetCharacterMovement()->MaxWalkSpeed = FMath::Clamp(Profile.SpeedCm,50.f,350.f);
        if (!Actor->GetController()) Actor->SpawnDefaultController();
        ++Count;
        OnResidentSpawned(Actor,Profile);
    }
    return Count;
}

bool ALevelBoxWorld::MoveResident(const FString& CharacterId, bool GoHome)
{
    if (!HasAuthority()) return false;
    ACharacter* Person = Residents.FindRef(CharacterId).Get();
    if (!IsValid(Person)) return false;
    AAIController* Controller = Cast<AAIController>(Person->GetController());
    const FLevelBoxCharacter* Profile = Characters.FindByPredicate([&CharacterId](const FLevelBoxCharacter& C){
        return C.CharacterId == CharacterId;
    });
    if (!Controller || !Profile || !Profile->Enabled || !(GoHome ? Profile->HasSpawn : Profile->HasGoal)) return false;
    UNavigationSystemV1* Nav = FNavigationSystem::GetCurrent<UNavigationSystemV1>(GetWorld());
    FNavLocation Floor;
    const FVector Target = GetActorTransform().TransformPosition(GoHome ? Profile->Spawn : Profile->Destination);
    if (!Nav || !Nav->ProjectPointToNavigation(Target,Floor,FVector(150,150,180))) return false;
    return Controller->MoveToLocation(Floor.Location,45.f,true,true,false,false,nullptr,false) != EPathFollowingRequestResult::Failed;
}

int32 ALevelBoxWorld::ApplyResidentSchedule(int32 Hour)
{
    if (Hour < 0 || Hour > 23) return 0;
    int32 Count = 0;
    for (const FLevelBoxCharacter& C : Characters)
    {
        const bool Away = C.StartHour < C.EndHour ? Hour >= C.StartHour && Hour < C.EndHour :
            C.StartHour > C.EndHour && (Hour >= C.StartHour || Hour < C.EndHour);
        if (MoveResident(C.CharacterId, !Away || !C.HasGoal)) ++Count;
    }
    return Count;
}

void ALevelBoxWorld::EndPlay(const EEndPlayReason::Type EndPlayReason)
{
    if (EndPlayReason == EEndPlayReason::Destroyed)
        for (auto& Pair : Residents) if (IsValid(Pair.Value.Get())) Pair.Value->Destroy();
    Residents.Reset();
    Super::EndPlay(EndPlayReason);
}
