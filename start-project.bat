@echo off
setlocal EnableDelayedExpansion

title Hackathon SENAC Startup

echo ==========================================
echo HACKATHON SENAC - STARTUP
echo ==========================================
echo.

REM ==================================================
REM JAVA
REM ==================================================

java -version >nul 2>&1

if errorlevel 1 (
    echo [MISSING] Java
    echo Instalando Java...

    winget install --id EclipseAdoptium.Temurin.21.JDK -e --accept-package-agreements --accept-source-agreements

    echo.
    echo Reinicie o script apos a instalacao.
    pause
    exit /b
)

echo [OK] Java

REM ==================================================
REM NODE
REM ==================================================

node -v >nul 2>&1

if errorlevel 1 (
    echo [MISSING] Node.js
    echo Instalando Node.js...

    winget install --id OpenJS.NodeJS.LTS -e --accept-package-agreements --accept-source-agreements

    echo.
    echo Reinicie o script apos a instalacao.
    pause
    exit /b
)

echo [OK] Node.js

REM ==================================================
REM NPM
REM ==================================================

call npm -v >nul 2>&1

if errorlevel 1 (
    echo [ERRO] npm nao encontrado.
    echo Reinstale o Node.js.
    pause
    exit /b
)

echo [OK] npm

REM ==================================================
REM POSTGRESQL
REM ==================================================

set "POSTGRES_FOUND=0"
set "PSQL_EXE="

REM Verifica no PATH

where psql >nul 2>&1

if not errorlevel 1 (
    set "POSTGRES_FOUND=1"
)

REM Procura em C:\Program Files\PostgreSQL\*

for /d %%D in ("C:\Program Files\PostgreSQL\*") do (
    if exist "%%D\bin\psql.exe" (
        set "POSTGRES_FOUND=1"
        set "PSQL_EXE=%%D\bin\psql.exe"
    )
)

REM Procura serviços PostgreSQL

sc query state^= all | findstr /I postgres >nul

if not errorlevel 1 (
    set "POSTGRES_FOUND=1"
)

if "!POSTGRES_FOUND!"=="0" (

    echo [MISSING] PostgreSQL
    echo.
    echo Baixe em:
    echo https://www.postgresql.org/download/windows/
    echo.
    pause
    exit /b

)

echo [OK] PostgreSQL encontrado

if defined PSQL_EXE (
    echo Caminho: !PSQL_EXE!
)

REM ==================================================
REM OLLAMA
REM ==================================================

set "OLLAMA_EXE="

where ollama >nul 2>&1

if not errorlevel 1 (
    set "OLLAMA_EXE=ollama"
)

if exist "%LOCALAPPDATA%\Programs\Ollama\ollama.exe" (
    set "OLLAMA_EXE=%LOCALAPPDATA%\Programs\Ollama\ollama.exe"
)

if exist "C:\Program Files\Ollama\ollama.exe" (
    set "OLLAMA_EXE=C:\Program Files\Ollama\ollama.exe"
)

if not defined OLLAMA_EXE (

    echo [MISSING] Ollama
    echo Instalando Ollama...

    winget install --id Ollama.Ollama -e --accept-package-agreements --accept-source-agreements

    if exist "%LOCALAPPDATA%\Programs\Ollama\ollama.exe" (
        set "OLLAMA_EXE=%LOCALAPPDATA%\Programs\Ollama\ollama.exe"
    )

    if exist "C:\Program Files\Ollama\ollama.exe" (
        set "OLLAMA_EXE=C:\Program Files\Ollama\ollama.exe"
    )
)

if not defined OLLAMA_EXE (
    echo.
    echo [ERRO] Nao foi possivel localizar o Ollama.
    pause
    exit /b
)

echo [OK] Ollama

REM ==================================================
REM INICIAR OLLAMA
REM ==================================================

netstat -ano | findstr ":11434" >nul

if errorlevel 1 (

    echo Iniciando Ollama...

    start "OLLAMA" cmd /k "\"%OLLAMA_EXE%\" serve"

    timeout /t 8 >nul

) else (

    echo [OK] Ollama ja esta rodando.

)

REM ==================================================
REM MODELO IA
REM ==================================================

"%OLLAMA_EXE%" list | findstr /I qwen2.5vl >nul

if errorlevel 1 (

    echo Baixando modelo qwen2.5vl:3b...

    "%OLLAMA_EXE%" pull qwen2.5vl:3b

) else (

    echo [OK] Modelo qwen2.5vl:3b encontrado

)

REM ==================================================
REM APLICAR SCHEMA.SQL
REM ==================================================

if exist "schema.sql" (

    echo.
    echo Verificando schema...

    psql -U postgres -d postgres -c "SELECT 1 FROM estabelecimentos LIMIT 1;" >nul 2>&1

    if errorlevel 1 (

        echo Aplicando schema.sql...

        psql -U postgres -d postgres -f schema.sql

    ) else (

        echo [OK] Schema ja existe.

    )

) else (

    echo [AVISO] schema.sql nao encontrado.

)


REM ==================================================
REM BACKEND
REM ==================================================

if not exist "backend\mvnw.cmd" (
    echo.
    echo [ERRO] backend\mvnw.cmd nao encontrado
    pause
    exit /b
)

echo.
echo Iniciando Backend...

start "BACKEND" cmd /k "cd backend && call mvnw.cmd spring-boot:run"

timeout /t 10 >nul

REM ==================================================
REM FRONTEND
REM ==================================================

if not exist "frontend\senac-nearby\package.json" (
    echo.
    echo [ERRO] frontend\senac-nearby\package.json nao encontrado
    pause
    exit /b
)

echo.
echo Iniciando Frontend...

start "FRONTEND" cmd /k "cd frontend\senac-nearby && call npm install && call npx expo start --clear"

echo.
echo ==========================================
echo AMBIENTE INICIADO
echo ==========================================
echo.
echo Swagger:
echo http://localhost:8080/swagger-ui.html
echo.
echo Ollama:
echo http://localhost:11434
echo.
pause