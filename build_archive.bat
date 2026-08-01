@echo off
setlocal
cd /d "%~dp0\.."
py -m pip install --upgrade pygbag
py -m pygbag --archive Vector_Dominion_Web/main.py
endlocal
