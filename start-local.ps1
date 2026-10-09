$ErrorActionPreference = 'Stop'
$project = $PSScriptRoot
$runtime = Join-Path $project '.local'
function Test-Port($port) {
    $client = New-Object System.Net.Sockets.TcpClient
    try { $client.Connect('127.0.0.1', $port); return $true } catch { return $false } finally { $client.Dispose() }
}
if (-not (Test-Port 3306)) {
    $mysql = Join-Path $runtime 'mysql-8.4.11-winx64/bin/mysqld.exe'
    $config = Join-Path $runtime 'my.ini'
    Start-Process -FilePath $mysql -ArgumentList "--defaults-file=`"$config`"" -WorkingDirectory $runtime -WindowStyle Hidden
    for ($i = 0; $i -lt 30 -and -not (Test-Port 3306); $i++) { Start-Sleep -Seconds 1 }
    if (-not (Test-Port 3306)) { throw 'MySQL did not start. Check .local/mysql-error.log.' }
}
$node = (Get-Command node.exe).Source
if (-not (Test-Port 5000)) {
    Start-Process -FilePath $node -ArgumentList 'server.js' -WorkingDirectory (Join-Path $project 'backend') -WindowStyle Hidden -RedirectStandardOutput (Join-Path $runtime 'backend.log') -RedirectStandardError (Join-Path $runtime 'backend-error.log')
}
if (-not (Test-Port 5173)) {
    Start-Process -FilePath $node -ArgumentList 'node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5173 --strictPort' -WorkingDirectory (Join-Path $project 'frontend') -WindowStyle Hidden -RedirectStandardOutput (Join-Path $runtime 'frontend.log') -RedirectStandardError (Join-Path $runtime 'frontend-error.log')
}
Write-Host 'Website: http://127.0.0.1:5173'
Write-Host 'Backend: http://127.0.0.1:5000/api/health'
