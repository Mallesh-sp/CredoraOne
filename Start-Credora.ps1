$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot
if (-not (Test-Path .env)) {
    $password = [guid]::NewGuid().ToString("N")
    Set-Content -Path .env -Value "DB_PASSWORD=$password" -Encoding Ascii
}
docker compose up --build -d
if ($LASTEXITCODE -ne 0) { throw "Check Docker Desktop and run this script again." }
for ($i=0; $i -lt 50; $i++) {
    try {
        $null = Invoke-WebRequest -Uri "http://localhost:8080/" -UseBasicParsing -TimeoutSec 3
        Start-Process "http://localhost:8080/"
        exit
    } catch { Start-Sleep -Seconds 2 }
}
Write-Host "Check startup with docker compose logs app db"
