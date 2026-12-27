@echo off
setlocal EnableExtensions
set "REPO_ROOT=%~dp0"
if "%REPO_ROOT:~-1%"=="\" set "REPO_ROOT=%REPO_ROOT:~0,-1%"
set "CLI_EXE=%REPO_ROOT%\target\release\aura-theme.exe"
set "DAEMON_EXE=%REPO_ROOT%\target\release\aura-theme-daemon.exe"
pushd "%REPO_ROOT%" >nul 2>&1
if not exist "%CLI_EXE%" goto need_build
if not exist "%DAEMON_EXE%" goto need_build
goto do_launch
:need_build
echo [Aura Studio] Building Rust binaries (first run)...
cargo build --release
if errorlevel 1 (
    echo [Error] Build failed. Make sure Rust cargo is installed.
    pause
    popd >nul 2>&1
    exit /b 1
)
:do_launch
"%CLI_EXE%" --root "%REPO_ROOT%" launch
if errorlevel 1 (
    echo.
    echo [Error] Aura Studio failed to launch. Press any key to close.
    pause
    popd >nul 2>&1
    exit /b 1
)
popd >nul 2>&1
exit /b 0
