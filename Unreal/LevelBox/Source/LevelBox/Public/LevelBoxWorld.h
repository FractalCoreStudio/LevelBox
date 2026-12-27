#pragma once

#include "CoreMinimal.h"
#include "GameFramework/Actor.h"
#include "Engine/StaticMesh.h"
#include "LevelBoxWorld.generated.h"

class ACharacter;
class UPCGComponent;
class UPCGGraph;
class UProceduralMeshComponent;
class USplineComponent;
class UMaterialInterface;

USTRUCT(BlueprintType)
struct LEVELBOX_API FLevelBoxRoute
{
    GENERATED_BODY()
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString RouteId;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Region;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Traffic;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Marking;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") int32 Limit = 50;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") bool Crosswalk = true;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") bool Arrows = true;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") bool Lamps = false;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Kind;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") float Width = 0;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") int32 Lines = 1;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") int32 ForwardLines = 0;
    // River cross-sections in cm, one full width per spline sample.
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<float> PointWidths;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") float Depth = 0;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") float BankWidth = 0;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Support;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") bool Branch = false;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString Left;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString Right;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString Parking;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") int32 ParkingAngle = 45;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<FVector> Points;
};

USTRUCT(BlueprintType)
struct LEVELBOX_API FLevelBoxSocket
{
    GENERATED_BODY()
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString ObjectId;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString Label;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Usage;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Architecture;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Roof;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Slot;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName SocketName;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") int32 OwnerIndex = -1;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") int32 Seed = 0;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FVector Position = FVector::ZeroVector;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") float Yaw = 0;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FVector Size = FVector::ZeroVector;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<int32> Links;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<float> Distances;
};

USTRUCT(BlueprintType)
struct LEVELBOX_API FLevelBoxQuest
{
    GENERATED_BODY()
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString QuestId;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString Label;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<FString> Steps;
};

USTRUCT()
struct FLevelBoxSurface
{
    GENERATED_BODY()
    UPROPERTY() FName Layer;
    UPROPERTY() FName MaterialKey;
    UPROPERTY() TArray<FVector2D> UVs;
    UPROPERTY() FString Buffer;
};

USTRUCT(BlueprintType)
struct LEVELBOX_API FLevelBoxCharacter
{
    GENERATED_BODY()
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString CharacterId;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString Label;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Avatar;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FName Role;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString HomeId;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FString GoalId;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") float HeightCm = 175;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") float SpeedCm = 140;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") int32 StartHour = 8;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") int32 EndHour = 18;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") bool Enabled = true;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") bool HasSpawn = false;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") bool HasGoal = false;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FVector Spawn = FVector::ZeroVector;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FVector Destination = FVector::ZeroVector;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<FVector> PreviewPath;
};

USTRUCT()
struct FLevelBoxDocument
{
    GENERATED_BODY()
    UPROPERTY() FString Format;
    UPROPERTY() FString MapName;
    UPROPERTY() int32 Seed = 0;
    UPROPERTY() TArray<FLevelBoxRoute> Routes;
    UPROPERTY() TArray<FLevelBoxQuest> Quests;
    UPROPERTY() TArray<FLevelBoxCharacter> Characters;
    UPROPERTY() TArray<FLevelBoxSocket> Sockets;
    UPROPERTY() TArray<FLevelBoxSurface> Surfaces;
};

USTRUCT(BlueprintType)
struct LEVELBOX_API FLevelBoxRule
{
    GENERATED_BODY()
    // Soft references are resolved once per unique path during a rebuild.
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Placement") TArray<TSoftObjectPtr<UStaticMesh>> Variants;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Placement") FName MeshSocket = TEXT("LB_Base");
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Placement") bool FitBox = false;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Placement") FTransform Adjustment = FTransform::Identity;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Placement") bool UsePCG = true;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Placement") bool Hidden = false;
};

USTRUCT(BlueprintType)
struct LEVELBOX_API FLevelBoxPoint
{
    GENERATED_BODY()
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FLevelBoxSocket Source;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") FTransform Local = FTransform::Identity;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TSoftObjectPtr<UStaticMesh> Mesh;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") bool ManagedByPCG = false;
};

UCLASS(Blueprintable)
class LEVELBOX_API ALevelBoxWorld : public AActor
{
    GENERATED_BODY()
public:
    ALevelBoxWorld();

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Level Box|Import", meta=(FilePathFilter="json"))
    FFilePath SourceFile;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Level Box|Palette")
    TMap<FName,FLevelBoxRule> Rules;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Level Box|Palette")
    TMap<FName,TObjectPtr<UMaterialInterface>> SurfaceMaterials;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Level Box|Palette")
    TObjectPtr<UStaticMesh> Placeholder;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Level Box|Generation")
    TObjectPtr<UPCGGraph> PlacementGraph;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Level Box|Generation")
    int32 VariantSeed = 0;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Level Box|Generation")
    bool SurfaceCollision = true;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Level Box")
    TObjectPtr<UProceduralMeshComponent> Ground;

    UPROPERTY(VisibleAnywhere, BlueprintReadOnly, Category="Level Box")
    TObjectPtr<UPCGComponent> Generator;

    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Level Box|Palette")
    TMap<FString,TSoftObjectPtr<UStaticMesh>> ObjectOverrides;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<FLevelBoxQuest> Quests;
    UPROPERTY(BlueprintReadOnly, Category="Level Box|People") TArray<FLevelBoxCharacter> Characters;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Level Box|People")
    TMap<FName,TSoftClassPtr<ACharacter>> CharacterClasses;
    UPROPERTY(Transient, BlueprintReadOnly, Category="Level Box|People")
    TMap<FString,TObjectPtr<ACharacter>> Residents;

    /** Server only. Projects each entrance onto navigation and skips already spawned residents. */
    UFUNCTION(BlueprintCallable, Category="Level Box|People") int32 SpawnResidents();
    UFUNCTION(BlueprintCallable, Category="Level Box|People") bool MoveResident(const FString& CharacterId, bool GoHome);
    /** Call on schedule changes, not on Tick. Returns the number of accepted movement requests. */
    UFUNCTION(BlueprintCallable, Category="Level Box|People") int32 ApplyResidentSchedule(int32 Hour);
    UFUNCTION(BlueprintImplementableEvent, Category="Level Box|People") void OnResidentSpawned(ACharacter* Resident, const FLevelBoxCharacter& Profile);
    virtual void EndPlay(const EEndPlayReason::Type EndPlayReason) override;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<FLevelBoxSocket> Sockets;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<FLevelBoxRoute> Routes;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<FLevelBoxPoint> Points;
    UPROPERTY(BlueprintReadOnly, Category="Level Box") TArray<TObjectPtr<USplineComponent>> Splines;
    UPROPERTY(VisibleInstanceOnly, BlueprintReadOnly, Category="Level Box|Import") FString Status;

    UFUNCTION(BlueprintCallable, CallInEditor, Category="Level Box") void ImportLevelBox();
    UFUNCTION(BlueprintCallable, CallInEditor, Category="Level Box") void RebuildInstances();
    /** Compare expected per-mesh counts with local ISM/HISM output once PCG has finished. */
    UFUNCTION(BlueprintCallable, CallInEditor, Category="Level Box") void CheckInstances();
    UFUNCTION(BlueprintPure, Category="Level Box") TArray<FTransform> QuestLocations(const FString& QuestId) const;
    UFUNCTION(BlueprintPure, Category="Level Box") TArray<FTransform> FindSocketTransforms(FName Slot) const;
    UFUNCTION(BlueprintNativeEvent, Category="Level Box")
    FTransform AdjustPlacement(const FLevelBoxSocket& Socket, const FTransform& Local) const;
    UFUNCTION(BlueprintImplementableEvent, Category="Level Box") void OnLevelBoxRebuilt();
};

