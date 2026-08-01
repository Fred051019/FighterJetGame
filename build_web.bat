@echo off
setlocal
cd /d "%~dp0\.."
py -m pip install --upgrade pygbag
py -m pygbag Vector_Dominion_Web
endlocal
