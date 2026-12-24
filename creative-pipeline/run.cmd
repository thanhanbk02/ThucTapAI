@echo off
setlocal
set "PIPELINE_NODE="
for /f "delims=" %%N in ('%SystemRoot%\System32\where.exe node 2^>nul') do if not defined PIPELINE_NODE set "PIPELINE_NODE=%%N"
if not defined PIPELINE_NODE if exist "%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe" set "PIPELINE_NODE=%USERPROFILE%\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin\node.exe"
if not defined PIPELINE_NODE (
  echo Node.js was not found. Install Node.js from https://nodejs.org/ and reopen your terminal.
  exit /b 1
)
if /i "%~1"=="--test" (
  "%PIPELINE_NODE%" "%~dp0test.cjs"
) else (
  "%PIPELINE_NODE%" "%~dp0pipeline.cjs" %*
)
exit /b %errorlevel%
