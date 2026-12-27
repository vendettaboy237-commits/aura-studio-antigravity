@echo off
setlocal EnableExtensions
for %%I in ("%~dp0..") do set "REPO_ROOT=%%~fI"
set "CLI_EXE=%REPO_ROOT%\target\release\aura-theme.exe"
set "DAEMON_EXE=%REPO_ROOT%\target\release\aura-theme-daemon.exe"

pushd "%REPO_ROOT%" >nul 2>&1

if not "%~1"=="" (
    call :ensure_built
    if errorlevel 1 (
        popd >nul 2>&1
        exit /b 1
    )
    "%CLI_EXE%" --root "%REPO_ROOT%" %*
    set "EXIT_CODE=%errorlevel%"
    popd >nul 2>&1
    exit /b %EXIT_CODE%
)

call :ensure_built
if errorlevel 1 (
    pause
    popd >nul 2>&1
    exit /b 1
)

:menu
cls
echo ============================================================================
echo   AURA STUDIO - Moteur de Themes Personnalises pour Antigravity (Rust)
echo ============================================================================
echo   [1] Installer et demarrer en arriere-plan (install)
echo   [2] Reparer apres une mise a jour Antigravity (repair)
echo   [3] Recompiler les themes et le moteur JS (build)
echo   [4] Verifier l'etat du daemon et la RAM (status)
echo   [5] Diagnostic live CDP et sante des selecteurs (verify)
echo   [6] Lister les presets disponibles (themes)
echo   [7] Mode developpeur avec auto-rebuild (install --watch-themes)
echo   [8] Arreter le daemon (stop)
echo   [9] Desinstaller proprement et restaurer l'UI par defaut (uninstall)
echo   [0] Quitter
echo ============================================================================
set /p "CHOICE=Choisissez une option [0-9] : "

if "%CHOICE%"=="1" goto do_install
if "%CHOICE%"=="2" goto do_repair
if "%CHOICE%"=="3" goto do_build
if "%CHOICE%"=="4" goto do_status
if "%CHOICE%"=="5" goto do_verify
if "%CHOICE%"=="6" goto do_themes
if "%CHOICE%"=="7" goto do_watch
if "%CHOICE%"=="8" goto do_stop
if "%CHOICE%"=="9" goto do_uninstall
if "%CHOICE%"=="0" goto do_exit

echo [!] Option invalide. Choisissez un chiffre entre 0 et 9.
pause
goto menu

:do_install
"%CLI_EXE%" --root "%REPO_ROOT%" install
echo.
pause
goto menu

:do_repair
"%CLI_EXE%" --root "%REPO_ROOT%" repair
echo.
pause
goto menu

:do_build
"%CLI_EXE%" --root "%REPO_ROOT%" build
echo.
pause
goto menu

:do_status
"%CLI_EXE%" --root "%REPO_ROOT%" status
echo.
pause
goto menu

:do_verify
"%CLI_EXE%" --root "%REPO_ROOT%" verify
echo.
pause
goto menu

:do_themes
"%CLI_EXE%" --root "%REPO_ROOT%" themes
echo.
pause
goto menu

:do_watch
"%CLI_EXE%" --root "%REPO_ROOT%" install --watch-themes
echo.
pause
goto menu

:do_stop
"%CLI_EXE%" --root "%REPO_ROOT%" stop
echo.
pause
goto menu

:do_uninstall
"%CLI_EXE%" --root "%REPO_ROOT%" uninstall
echo.
pause
goto menu

:do_exit
popd >nul 2>&1
exit /b 0

:ensure_built
if exist "%CLI_EXE%" if exist "%DAEMON_EXE%" exit /b 0
where cargo >nul 2>&1
if errorlevel 1 (
    echo [Erreur] Rust ^(cargo^) introuvable dans le PATH.
    exit /b 1
)
echo [Setup] Compilation Release Rust ^(cargo build --release^)...
cargo build --release
if errorlevel 1 (
    echo [Erreur] Echec de cargo build --release.
    exit /b 1
)
exit /b 0
