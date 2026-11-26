<#
.SYNOPSIS
  Configure les tâches planifiées Windows quotidiennes et de redémarrage pour Granmed.store.
  Cadence :
    1. Matin : 09h30 tous les jours (avec rattrapage automatique si machine éteinte)
    2. Après-midi : 16h15 tous les jours (avec rattrapage automatique)
    3. Au démarrage système (AtStartup) : Déclenchement 2 min après le boot du serveur
    4. À l'ouverture de session (AtLogOn) : Déclenchement 1 min après le login
#>

$ProjectDir = "C:\Users\Administrateur\Documents\project\granmed"
$BunPath = "C:\Users\Administrateur\.bun\bin\bun.exe"
if (-not (Test-Path $BunPath)) {
    $BunPath = (Get-Command bun.exe -ErrorAction SilentlyContinue).Source
    if (-not $BunPath) { $BunPath = "bun.exe" }
}

$ScriptPath = "$ProjectDir\scripts\auto-daily-runner.ts"

Write-Host "═════════════════════════════════════════════════════════════════" -ForegroundColor Cyan
Write-Host "  PLANIFICATEUR DE TÂCHES WINDOWS ROBUSTE — GRANMED.STORE" -ForegroundColor Cyan
Write-Host "  Cadence : 09h30 (Matin), 16h15 (Après-midi) & Redémarrage (AtStartup)" -ForegroundColor Cyan
Write-Host "  Survie aux redémarrages serveur & rattrapage automatique" -ForegroundColor Cyan
Write-Host "═════════════════════════════════════════════════════════════════`n" -ForegroundColor Cyan

$Settings = New-ScheduledTaskSettingsSet -AllowStartIfOnBatteries -DontStopIfGoingOnBatteries -StartWhenAvailable -ExecutionTimeLimit (New-TimeSpan -Hours 1)
$Principal = New-ScheduledTaskPrincipal -UserId $env:USERNAME -LogonType Interactive -RunLevel Highest

# 1. Tâche du Matin (09h30)
$TaskMatin = "Granmed_DailyBlog_Matin"
$ActionMatin = New-ScheduledTaskAction -Execute $BunPath -Argument "run `"$ScriptPath`" --slot=matin" -WorkingDirectory $ProjectDir
$TriggerMatin = New-ScheduledTaskTrigger -Daily -At "09:30"
Unregister-ScheduledTask -TaskName $TaskMatin -Confirm:$false -ErrorAction SilentlyContinue
Register-ScheduledTask -TaskName $TaskMatin -Action $ActionMatin -Trigger $TriggerMatin -Settings $Settings -Principal $Principal -Description "Publication quotidienne blog Granmed (Matin 09h30)" | Out-Null
Write-Host "✓ Tâche planifiée créée : $TaskMatin (09h30 tous les jours + rattrapage)" -ForegroundColor Green

# 2. Tâche de l'Après-midi (16h15)
$TaskApresMidi = "Granmed_DailyBlog_ApresMidi"
$ActionApresMidi = New-ScheduledTaskAction -Execute $BunPath -Argument "run `"$ScriptPath`" --slot=apres-midi" -WorkingDirectory $ProjectDir
$TriggerApresMidi = New-ScheduledTaskTrigger -Daily -At "16:15"
Unregister-ScheduledTask -TaskName $TaskApresMidi -Confirm:$false -ErrorAction SilentlyContinue
Register-ScheduledTask -TaskName $TaskApresMidi -Action $ActionApresMidi -Trigger $TriggerApresMidi -Settings $Settings -Principal $Principal -Description "Publication quotidienne blog Granmed (Après-midi 16h15)" | Out-Null
Write-Host "✓ Tâche planifiée créée : $TaskApresMidi (16h15 tous les jours + rattrapage)" -ForegroundColor Green

# 3. Tâche au Démarrage Système (AtStartup - 2 min après boot)
$TaskBoot = "Granmed_DailyBlog_AtStartup"
$ActionBoot = New-ScheduledTaskAction -Execute $BunPath -Argument "run `"$ScriptPath`"" -WorkingDirectory $ProjectDir
$TriggerBoot = New-ScheduledTaskTrigger -AtStartup
$TriggerBoot.Delay = "PT2M" # 2 minutes delay
Unregister-ScheduledTask -TaskName $TaskBoot -Confirm:$false -ErrorAction SilentlyContinue
Register-ScheduledTask -TaskName $TaskBoot -Action $ActionBoot -Trigger $TriggerBoot -Settings $Settings -Principal $Principal -Description "Vérification et publication Granmed 2 min après le redémarrage du serveur" | Out-Null
Write-Host "✓ Tâche planifiée créée : $TaskBoot (Démarrage système AtStartup + délai 2m)" -ForegroundColor Green

# 4. Tâche à l'Ouverture de Session (AtLogOn - 1 min après logon)
$TaskLogon = "Granmed_DailyBlog_AtLogon"
$ActionLogon = New-ScheduledTaskAction -Execute $BunPath -Argument "run `"$ScriptPath`"" -WorkingDirectory $ProjectDir
$TriggerLogon = New-ScheduledTaskTrigger -AtLogOn
$TriggerLogon.Delay = "PT1M" # 1 minute delay
Unregister-ScheduledTask -TaskName $TaskLogon -Confirm:$false -ErrorAction SilentlyContinue
Register-ScheduledTask -TaskName $TaskLogon -Action $ActionLogon -Trigger $TriggerLogon -Settings $Settings -Principal $Principal -Description "Vérification et publication Granmed 1 min après ouverture de session" | Out-Null
Write-Host "✓ Tâche planifiée créée : $TaskLogon (Ouverture de session AtLogOn + délai 1m)" -ForegroundColor Green

Write-Host "`n🎉 Système de planification résilient configuré avec succès !" -ForegroundColor Yellow
Write-Host "Le serveur exécutera automatiquement le runner quotidien à 09h30, 16h15 ET après tout redémarrage système.`n"
