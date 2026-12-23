$ErrorActionPreference = 'Stop'
Set-Location (Join-Path $PSScriptRoot '..')
$env:DB_HOST = Read-Host 'TiDB host from Connect'
if ($env:DB_HOST -notmatch '^[a-z0-9.-]+\.tidbcloud\.com$') { throw 'Use the TiDB public host only' }
$env:DB_PORT = '4000'
$env:DB_NAME = 'credora'
$env:DB_USER = Read-Host 'TiDB user including prefix'
$env:FRONTEND_ORIGIN = 'http://localhost:8080'
$env:SECURE_COOKIE = 'false'
$env:PORT = '8080'
foreach ($key in 'DB_PASSWORD','JWT_SECRET','PASSPORT_SECRET') {
    $value = Read-Host "Enter $key privately" -AsSecureString
    if (!$value.Length) { throw "Missing $key" }
    [Environment]::SetEnvironmentVariable($key, [Net.NetworkCredential]::new('', $value).Password, 'Process')
}
try {
    docker build -f Dockerfile.render -t credora-backend-local .
    if ($LASTEXITCODE -ne 0) { throw 'Image build failed' }
    docker run --rm -p 127.0.0.1:8080:8080 -e DB_HOST -e DB_PORT -e DB_NAME -e DB_USER -e DB_PASSWORD -e JWT_SECRET -e PASSPORT_SECRET -e FRONTEND_ORIGIN -e PORT -e SECURE_COOKIE credora-backend-local
} finally {
    Remove-Item Env:DB_PASSWORD,Env:JWT_SECRET,Env:PASSPORT_SECRET -ErrorAction SilentlyContinue
}
