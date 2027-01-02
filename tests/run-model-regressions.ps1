param([string]$PythonExecutable)

$ErrorActionPreference = 'Stop'
$PSNativeCommandUseErrorActionPreference = $false
$esbuild = './node_modules/@esbuild/win32-x64/esbuild.exe'
$node = (Get-Command node -CommandType Application | Select-Object -First 1).Source
$failures = [System.Collections.Generic.List[string]]::new()
$passed = 0

Push-Location (Join-Path $PSScriptRoot '..')
try {
    if (-not (Test-Path -LiteralPath $esbuild -PathType Leaf)) {
        throw "esbuild fehlt unter $esbuild. Die vorhandenen Abhängigkeiten installieren."
    }
    New-Item -ItemType Directory -Force -Path test-results | Out-Null
    $models = Get-ChildItem -LiteralPath tests -File -Filter '*-model.ts' | Sort-Object Name

    foreach ($model in $models) {
        Write-Host "`n$($model.Name)"
        $format = 'esm'
        $extension = 'mjs'
        if ($model.BaseName -eq 'transit-quality-model') {
            $format = 'cjs'
            $extension = 'cjs'
        }
        $bundle = "test-results/qa-$($model.BaseName).$extension"
        & $esbuild "tests/$($model.Name)" --bundle --platform=node "--format=$format" "--outfile=$bundle"
        if ($LASTEXITCODE -ne 0) {
            $failures.Add("$($model.Name) (Bundle)")
            continue
        }

        & $node $bundle
        if ($LASTEXITCODE -ne 0) {
            $failures.Add("$($model.Name) (Test)")
        } else {
            $passed++
        }
    }

    if ($PythonExecutable) {
        Write-Host "`nsurface-repair.py"
        & $PythonExecutable -B tests/surface-repair.py
        if ($LASTEXITCODE -ne 0) {
            $failures.Add('surface-repair.py')
        } else {
            $passed++
        }
    }
} finally {
    Pop-Location
}

Write-Host "`n$passed bestanden, $($failures.Count) fehlgeschlagen."
if ($failures.Count) {
    $failures | ForEach-Object { Write-Host "FEHLER: $_" }
    exit 1
}
