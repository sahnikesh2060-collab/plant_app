@echo off
setlocal
cd /d "%~dp0"
title PlantDx - set Gemini API key

echo.
echo  This turns on the optional ONLINE second opinion (Google Gemini).
echo  When it is on, leaf photos are also sent to Google over the internet.
echo.
echo  1. Get a key at  https://aistudio.google.com/apikey
echo  2. Paste it below and press Enter.
echo     (Press Enter on an empty line to turn the online check OFF.)
echo.
set "KEY="
set /p "KEY=Gemini API key: "

if "%KEY%"=="" (
  if exist "backend\.env" del "backend\.env"
  echo.
  echo  Online check is OFF. The key file was removed.
  goto :done
)

> "backend\.env" echo GEMINI_API_KEY=%KEY%
echo.
echo  Saved to backend\.env  (this file stays on this computer; git ignores it^).

:done
echo  Close PlantDx and start it again with start.bat to apply the change.
echo.
pause
