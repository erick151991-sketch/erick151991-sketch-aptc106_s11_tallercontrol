@echo off
setlocal
cd /d "%~dp0"
set LOG=%~dp0log_compilacion.txt
echo === INICIO %DATE% %TIME% > "%LOG%"

where node >nul 2>&1
if errorlevel 1 (
  echo No se encontro Node.js en el PATH. Instalelo desde nodejs.org
  pause
  exit /b 1
)

node -v >> "%LOG%" 2>&1
call npm -v >> "%LOG%" 2>&1

echo [1/2] Instalando dependencias, la primera vez tarda unos minutos...
call npm install >> "%LOG%" 2>&1
echo INSTALL_FIN=%ERRORLEVEL% >> "%LOG%"

echo [2/2] Compilando la aplicacion...
call npm run build >> "%LOG%" 2>&1
echo BUILD_FIN=%ERRORLEVEL% >> "%LOG%"

echo === TERMINO %DATE% %TIME% >> "%LOG%"
echo.
echo ==========================================================
echo  Listo. La compilacion quedo en la carpeta docs\
echo  El detalle quedo en log_compilacion.txt
echo ==========================================================
echo.
pause
