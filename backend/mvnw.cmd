@REM ----------------------------------------------------------------------------
@REM Licensed to the Apache Software Foundation (ASF) under one
@REM or more contributor license agreements.  See the NOTICE file
@REM distributed with this work for additional information
@REM regarding copyright ownership.  The ASF licenses this file
@REM to you under the Apache License, Version 2.0 (the
@REM "License"); you may not use this file except in compliance
@REM with the License.  You may obtain a copy of the License at
@REM
@REM    https://www.apache.org/licenses/LICENSE-2.0
@REM
@REM Unless required by applicable law or agreed to in writing,
@REM software distributed under the License is distributed on an
@REM "AS IS" BASIS, WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND,
@REM either express or implied.  See the License for the specific
@REM language governing permissions and limitations under the License.
@REM ----------------------------------------------------------------------------

@REM ----------------------------------------------------------------------------
@REM Maven Start Up Batch script
@REM ----------------------------------------------------------------------------

@if "%MAVEN_BATCH_ECHO%"=="on" echo %MAVEN_BATCH_ECHO%
@setlocal

set ERROR_CODE=0

@REM To isolate internal variables from possible interference, set them first.
set MAVEN_PROJECTBASEDIR=%~dp0
if "%MAVEN_PROJECTBASEDIR:~-1%"=="\" set MAVEN_PROJECTBASEDIR=%MAVEN_PROJECTBASEDIR:~0,-1%

@REM Find maven.config file
set MAVEN_CONFIG_FILE="%MAVEN_PROJECTBASEDIR%\.mvn\maven.config"
set MAVEN_CONFIG=
if exist %MAVEN_CONFIG_FILE% (
  for /F "usebackq delims=" %%a in (%MAVEN_CONFIG_FILE%) do (
    set MAVEN_CONFIG=!MAVEN_CONFIG! %%a
  )
)

@REM Find maven-wrapper.jar
set WRAPPER_JAR="%MAVEN_PROJECTBASEDIR%\.mvn\wrapper\maven-wrapper.jar"
set WRAPPER_LAUNCHER=org.apache.maven.wrapper.MavenWrapperMain

if exist %WRAPPER_JAR% goto run

@REM Download maven-wrapper.jar if not present
powershell -Command "& {[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12; (New-Object Net.WebClient).DownloadFile('https://repo.maven.apache.org/maven2/org/apache/maven/wrapper/maven-wrapper/3.3.2/maven-wrapper-3.3.2.jar', '%WRAPPER_JAR%')}"

:run
@REM Find Java
if not "%JAVA_HOME%"=="" goto setJavaHome
set JAVA_EXE=java.exe
goto checkJava

:setJavaHome
set JAVA_EXE="%JAVA_HOME%\bin\java.exe"

:checkJava
%JAVA_EXE% -version >nul 2>&1
if %ERRORLEVEL% equ 0 goto start

echo Error: JAVA_HOME is not set or java.exe is not in PATH. >&2
exit /b 1

:start
%JAVA_EXE% -classpath %WRAPPER_JAR% "-Dmaven.multiModuleProjectDirectory=%MAVEN_PROJECTBASEDIR%" %WRAPPER_LAUNCHER% %*

if %ERRORLEVEL% neq 0 set ERROR_CODE=%ERRORLEVEL%

exit /b %ERROR_CODE%
