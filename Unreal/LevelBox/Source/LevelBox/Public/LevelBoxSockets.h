#pragma once

#include "CoreMinimal.h"
#include "PCGSettings.h"
#include "LevelBoxSockets.generated.h"

/** Source node for a graph on an ALevelBoxWorld. PCG-managed slots are excluded from HISM fallback. */
UCLASS(BlueprintType, ClassGroup=(Procedural))
class LEVELBOX_API ULevelBoxSocketsSettings : public UPCGSettings
{
    GENERATED_BODY()
public:
#if WITH_EDITOR
    virtual FName GetDefaultNodeName() const override { return TEXT("LevelBoxSockets"); }
    virtual FText GetDefaultNodeTitle() const override
    { return NSLOCTEXT("LevelBox","SocketsTitle","Level Box Sockets"); }
    virtual EPCGSettingsType GetType() const override { return EPCGSettingsType::InputOutput; }
#endif
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Sockets") FName Slot;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Sockets") bool OnlyManaged = true;
    UPROPERTY(EditAnywhere, BlueprintReadWrite, Category="Sockets") bool RequireMesh = true;
protected:
    virtual TArray<FPCGPinProperties> InputPinProperties() const override { return {}; }
    virtual TArray<FPCGPinProperties> OutputPinProperties() const override;
    virtual FPCGElementPtr CreateElement() const override;
};

