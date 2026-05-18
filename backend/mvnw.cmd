@REM ----------------------------------------------------------------------------
@REM Maven Wrapper startup batch script
@REM ----------------------------------------------------------------------------
@echo off
setlocal

set MAVEN_VERSION=3.9.6
set MAVEN_URL=https://archive.apache.org/dist/maven/maven-3/%MAVEN_VERSION%/binaries/apache-maven-%MAVEN_VERSION%-bin.zip

@REM Check if Maven is already installed
where mvn >nul 2>nul
if %ERRORLEVEL% EQU 0 (
    mvn %*
    goto end
)

@REM Download and use portable Maven
set MAVEN_HOME=%USERPROFILE%\.m2\wrapper\dists\apache-maven-%MAVEN_VERSION%
if not exist "%MAVEN_HOME%\bin\mvn.cmd" (
    echo Maven not found. Please install Maven from https://maven.apache.org/download.cgi
    echo Or run: winget install Apache.Maven
    exit /b 1
)

"%MAVEN_HOME%\bin\mvn.cmd" %*

:end
