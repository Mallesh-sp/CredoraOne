@echo off
cd /d "%~dp0backend"
call mvn clean verify
pause
