@echo off
setlocal
cd /d "%~dp0"
echo Levantando la vista previa en http://localhost:5173/
echo Cierre esta ventana para detener el servidor.
call npm run preview
pause
