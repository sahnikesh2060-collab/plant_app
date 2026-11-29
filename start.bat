@echo off
setlocal
cd /d "%~dp0"
title PlantDx - Plant Disease Detection

if not exist "backend\.venv\Scripts\python.exe" (
  echo First-time setup: creating the Python environment...
  py -3.12 -m venv backend\.venv 2>nul || python -m venv backend\.venv
  if errorlevel 1 goto :fail
)

backend\.venv\Scripts\python.exe -c "import flask, waitress, onnxruntime, segno" 2>nul
if errorlevel 1 (
  echo First-time setup: installing Python packages...
  backend\.venv\Scripts\python.exe -m pip install --quiet --upgrade pip
  backend\.venv\Scripts\python.exe -m pip install --quiet -r backend\requirements.txt
  if errorlevel 1 goto :fail
)

if not exist "frontend\dist\index.html" (
  echo First-time setup: building the web app...
  pushd frontend
  call npm install --no-audit --no-fund
  call npm run build
  popd
  if not exist "frontend\dist\index.html" goto :fail
)

backend\.venv\Scripts\python.exe backend\app.py
goto :end

:fail
echo.
echo Setup failed. Please read the messages above.

:end
pause
