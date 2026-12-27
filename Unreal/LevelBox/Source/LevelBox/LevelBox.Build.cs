using UnrealBuildTool;

public class LevelBox : ModuleRules
{
    public LevelBox(ReadOnlyTargetRules Target) : base(Target)
    {
        PCHUsage = PCHUsageMode.UseExplicitOrSharedPCHs;
        PublicDependencyModuleNames.AddRange(new[] { "Core", "CoreUObject", "Engine", "PCG", "ProceduralMeshComponent" });
        PrivateDependencyModuleNames.AddRange(new[] { "Json", "JsonUtilities", "AIModule", "NavigationSystem" });
    }
}
