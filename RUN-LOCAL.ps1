$ErrorActionPreference = 'Stop'
Set-Location $PSScriptRoot
if (!(Get-Command java -ErrorAction SilentlyContinue) -or !(Get-Command mvn -ErrorAction SilentlyContinue)) { throw 'Install JDK 21 and Maven 3.9 first.' }
if (!$env:DB_PASSWORD) { $env:DB_PASSWORD = Read-Host 'Local MySQL password' }
if (!$env:DB_USER) { $env:DB_USER = 'credora' }
if (!$env:DB_URL) { $env:DB_URL = 'jdbc:mysql://localhost:3306/credora?connectionTimeZone=UTC' }
if ($env:DB_URL -notmatch '^jdbc:mysql://(localhost|127\.0\.0\.1):') { throw 'Use a local development database, not production.' }
$env:SPRING_PROFILES_ACTIVE = 'local'
$env:BIND_ADDRESS = '127.0.0.1'
$env:PORT = '8080'
$env:SECURE_COOKIE = 'false'
$env:PUBLIC_BASE_URL = 'http://localhost:8080'
Set-Location backend
mvn spring-boot:run
if ($LASTEXITCODE -ne 0) { throw 'Backend startup failed. Check console output.' }
