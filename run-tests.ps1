# Script PowerShell pour exécuter tous les tests
# Usage: .\run-tests.ps1 [backend|frontend|all]

param(
    [string]$Target = "all"
)

Write-Host "==================================" -ForegroundColor Cyan
Write-Host "  Valorant Tracker - Tests Runner" -ForegroundColor Cyan
Write-Host "==================================" -ForegroundColor Cyan
Write-Host ""

function Invoke-BackendTests {
    Write-Host "📦 Exécution des tests Backend (Jest)..." -ForegroundColor Yellow
    Write-Host ""
    
    Push-Location "back"
    try {
        npm test
        $backendExitCode = $LASTEXITCODE
    }
    finally {
        Pop-Location
    }
    
    Write-Host ""
    if ($backendExitCode -eq 0) {
        Write-Host "✅ Tests Backend réussis!" -ForegroundColor Green
    } else {
        Write-Host "❌ Tests Backend échoués!" -ForegroundColor Red
    }
    Write-Host ""
    
    return $backendExitCode
}

function Invoke-FrontendTests {
    Write-Host "🎨 Exécution des tests Frontend (Vitest)..." -ForegroundColor Yellow
    Write-Host ""
    
    Push-Location "front"
    try {
        npm test
        $frontendExitCode = $LASTEXITCODE
    }
    finally {
        Pop-Location
    }
    
    Write-Host ""
    if ($frontendExitCode -eq 0) {
        Write-Host "✅ Tests Frontend réussis!" -ForegroundColor Green
    } else {
        Write-Host "❌ Tests Frontend échoués!" -ForegroundColor Red
    }
    Write-Host ""
    
    return $frontendExitCode
}

# Exécution selon le paramètre
$exitCode = 0

switch ($Target.ToLower()) {
    "backend" {
        $exitCode = Invoke-BackendTests
    }
    "frontend" {
        $exitCode = Invoke-FrontendTests
    }
    "all" {
        $backendCode = Invoke-BackendTests
        $frontendCode = Invoke-FrontendTests
        
        Write-Host "==================================" -ForegroundColor Cyan
        Write-Host "  Résumé des tests" -ForegroundColor Cyan
        Write-Host "==================================" -ForegroundColor Cyan
        
        if ($backendCode -eq 0 -and $frontendCode -eq 0) {
            Write-Host "✅ Tous les tests sont passés!" -ForegroundColor Green
            $exitCode = 0
        } else {
            if ($backendCode -ne 0) {
                Write-Host "❌ Tests Backend échoués" -ForegroundColor Red
            }
            if ($frontendCode -ne 0) {
                Write-Host "❌ Tests Frontend échoués" -ForegroundColor Red
            }
            $exitCode = 1
        }
    }
    default {
        Write-Host "❌ Paramètre invalide. Utilisez: backend, frontend ou all" -ForegroundColor Red
        $exitCode = 1
    }
}

Write-Host ""
exit $exitCode
