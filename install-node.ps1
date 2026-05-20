Write-Host "Downloading Node.js v22 LTS..." -ForegroundColor Cyan
$url = "https://nodejs.org/dist/v22.14.0/node-v22.14.0-x64.msi"
$output = Join-Path $env:TEMP "node-installer.msi"
Invoke-WebRequest -Uri $url -OutFile $output -UseBasicParsing
Write-Host "Download complete. Installing Node.js..." -ForegroundColor Cyan
Start-Process msiexec.exe -ArgumentList "/i", "`"$output`"", "/qn", "/norestart" -Wait -Verb RunAs
Write-Host "Node.js installed successfully!" -ForegroundColor Green
Write-Host "IMPORTANT: Close and reopen VS Code, then run: npm install" -ForegroundColor Yellow
