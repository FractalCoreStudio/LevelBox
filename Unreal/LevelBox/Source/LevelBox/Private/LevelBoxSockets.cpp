#include "LevelBoxSockets.h"
#include "LevelBoxWorld.h"
#include "PCGComponent.h"
#include "PCGContext.h"
#include "PCGElement.h"
#include "Data/PCGPointData.h"
#include "Metadata/PCGMetadata.h"
#include "Metadata/PCGMetadataAttributeTpl.h"

class FLevelBoxSocketsElement final : public IPCGElement
{
public:
    virtual bool CanExecuteOnlyOnMainThread(FPCGContext*) const override { return true; }
    virtual bool IsCacheable(const UPCGSettings*) const override { return false; }
protected:
    virtual bool ExecuteInternal(FPCGContext* Context) const override
    {
        const auto* Settings=Context->GetInputSettings<ULevelBoxSocketsSettings>();
        auto* Source=Context->SourceComponent.Get();
        const ALevelBoxWorld* World=Source ? Cast<ALevelBoxWorld>(Source->GetOwner()) : nullptr;
        if (!World || !Settings) return true;
        UPCGPointData* Data=NewObject<UPCGPointData>();
        FPCGTaggedData& Out=Context->OutputData.TaggedData.Emplace_GetRef();
        Out.Pin=PCGPinConstants::DefaultOutputLabel;
        Out.Data=Data;
        UPCGMetadata* Meta=Data->MutableMetadata();
        auto* Slot=Meta->CreateAttribute<FName>(TEXT("Slot"),NAME_None,false,false);
        auto* Socket=Meta->CreateAttribute<FName>(TEXT("SocketName"),NAME_None,false,false);
        auto* Id=Meta->CreateAttribute<FString>(TEXT("ObjectId"),FString(),false,false);
        auto* Usage=Meta->CreateAttribute<FName>(TEXT("Usage"),NAME_None,false,false);
        auto* Architecture=Meta->CreateAttribute<FName>(TEXT("Architecture"),NAME_None,false,false);
        auto* Owner=Meta->CreateAttribute<int32>(TEXT("OwnerIndex"),-1,false,false);
        auto* Size=Meta->CreateAttribute<FVector>(TEXT("BoxSize"),FVector::ZeroVector,false,false);
        auto* Asset=Meta->CreateAttribute<FSoftObjectPath>(TEXT("Mesh"),FSoftObjectPath(),false,false);
        auto& Output=Data->GetMutablePoints();
        Output.Reserve(World->Points.Num());
        for (const FLevelBoxPoint& P : World->Points)
        {
            if (Settings->OnlyManaged && !P.ManagedByPCG) continue;
            if (Settings->RequireMesh && P.Mesh.IsNull()) continue;
            if (!Settings->Slot.IsNone() && Settings->Slot!=P.Source.Slot) continue;
            FPCGPoint& Point=Output.AddDefaulted_GetRef();
            Point.Transform=P.Local*World->GetActorTransform();
            Point.Seed=P.Source.Seed;
            Point.Density=1.f;
            const auto Key=Meta->AddEntry();
            Point.MetadataEntry=Key;
            Slot->SetValue(Key,P.Source.Slot);
            Socket->SetValue(Key,P.Source.SocketName);
            Id->SetValue(Key,P.Source.ObjectId);
            Usage->SetValue(Key,P.Source.Usage);
            Architecture->SetValue(Key,P.Source.Architecture);
            Owner->SetValue(Key,P.Source.OwnerIndex);
            Size->SetValue(Key,P.Source.Size);
            Asset->SetValue(Key,P.Mesh.ToSoftObjectPath());
        }
        return true;
    }
};

TArray<FPCGPinProperties> ULevelBoxSocketsSettings::OutputPinProperties() const
{
    TArray<FPCGPinProperties> Pins;
    Pins.Emplace(PCGPinConstants::DefaultOutputLabel,EPCGDataType::Point);
    return Pins;
}

FPCGElementPtr ULevelBoxSocketsSettings::CreateElement() const
{
    return MakeShared<FLevelBoxSocketsElement>();
}

