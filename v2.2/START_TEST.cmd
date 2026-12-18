@echo off
cd /d "%~dp0"
where python >nul 2>nul
if errorlevel 1 (
  echo Python 3 is required. Install from python.org and try again.
  pause
  exit /b 1
)
if exist "dist\local-test\index.html" (
  python test_local.py --serve-existing --open
) else (
  python test_local.py --open
)
pause
