# 僅更新 akai-e693f 既有管理員專用 analytics 子集合
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path -Parent $PSScriptRoot)
node scripts/operations-report.mjs
if ($LASTEXITCODE) { throw '未通過報告欄位檢查' }
$safe = "$HOME/.claude/skills/firebase-stack-automation/scripts/gcloud-safe.ps1"
$token = & $safe -TimeoutSec 45 -- auth print-access-token --account=cagooo@gmail.com
if ($LASTEXITCODE) { throw '雲端授權失效' }
$h = @{Authorization="Bearer $token"}
$base = 'https://firestore.googleapis.com/v1/projects/akai-e693f/databases/(default)/documents'
function Get-LogTotal([string]$filter) {
  $entries = & $safe -TimeoutSec 55 -- logging read $filter --project=akai-e693f --account=cagooo@gmail.com --freshness=7d --limit=501 --format='value(insertId)'
  if($LASTEXITCODE){return $null}
  return @($entries).Count
}
$faults=Get-LogTotal 'resource.type=cloud_run_revision AND httpRequest.status>=500'
$badGets=Get-LogTotal 'resource.type=cloud_run_revision AND (resource.labels.service_name=recordpublicanalytics OR resource.labels.service_name=incrementtoolclick) AND httpRequest.status=400 AND httpRequest.requestMethod=GET'
$postErrors=Get-LogTotal 'resource.type=cloud_run_revision AND (resource.labels.service_name=recordpublicanalytics OR resource.labels.service_name=incrementtoolclick) AND httpRequest.status>=400 AND httpRequest.requestMethod=POST'
$report = Get-Content -Encoding UTF8 -Raw tmp/ops-report.json |ConvertFrom-Json
$report |Add-Member -NotePropertyName logs -NotePropertyValue @{faults=$faults;badGets=$badGets;postErrors=$postErrors}
$payload=$report|ConvertTo-Json -Compress -Depth 16
$doc='analytics/operations/reports/status'
$body=@{fields=@{report=@{stringValue=$payload}}}|ConvertTo-Json -Depth 6 -Compress
$res=Invoke-RestMethod -Uri "$base/$doc" -Method Patch -ContentType 'application/json; charset=utf-8' -Body ([Text.Encoding]::UTF8.GetBytes($body)) -Headers $h -TimeoutSec 30
if ($res.fields.report.stringValue -cne $payload){throw '寫入結果不符'}
$back=Invoke-RestMethod -Uri "$base/$doc" -Method Get -Headers $h -TimeoutSec 25
if ($back.fields.report.stringValue -cne $payload){throw '回讀結果不符'}
Write-Output "管理員報表已回讀 5xx=$faults GET400=$badGets POST4xx5xx=$postErrors"
