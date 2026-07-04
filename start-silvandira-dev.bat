@echo off
title Silvandira 360 - Servidor Local
cd /d "C:\Users\Luana.DIRETORIA\Documents\Codex\2026-06-16\projeto-silvandira-360-crie-uma-aplica"
set "PATH=C:\Users\Luana.DIRETORIA\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;%PATH%"
"C:\Users\Luana.DIRETORIA\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" "C:\Users\Luana.DIRETORIA\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\node_modules\pnpm\bin\pnpm.cjs" dev --hostname 127.0.0.1 --port 3000
pause
