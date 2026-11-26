#!/usr/bin/env bun
/**
 * CLI : `bun run daily:auto`
 *        ou `bun run daily:auto --slot=matin`
 *        ou `bun run daily:auto --slot=apres-midi`
 *        ou `bun run daily:auto --dry-run`
 *        ou `bun run daily:auto --force`
 *
 * MOTEUR D'EXÉCUTION QUOTIDIENNE AUTONOME — GRANMED.STORE
 * Unifié avec le standard d'automatisation b2bpro.store
 *
 * Déclenché automatiquement par :
 *  1. Planificateur de tâches Windows (09h30, 16h15, et démarrage système AtStartup / AtLogOn)
 *  2. Antigravity Daemon Scheduler (/schedule)
 *  3. Watchdog d'arrière-plan ou commande manuelle
 *
 * Processus 100 % automatisé en 6 étapes :
 *  1. Détection du créneau horaire (Matin 09h30 vs Après-midi 16h15)
 *  2. Sélection du prochain sujet bilingue de la banque éditoriale SGA™
 *  3. Recherche de mots-clés dynamiques en temps réel (Google Autocomplete FR/EN)
 *  4. Enregistrement de la paire (1 FR sur /fr/blog/ + 1 EN sur /en/blog/)
 *  5. Suite des 5 scripts de double vérification stricte (100 % S+ requis)
 *  6. Synchronisation sitemap.xml + llms.txt + llms-full.txt, réindexation GSC et journalisation
 */

import {
  appendFileSync,
  closeSync,
  existsSync,
  mkdirSync,
  openSync,
  statSync,
  unlinkSync,
} from "node:fs";
import { join } from "node:path";
import { getAllBlogArticles } from "../src/lib/blog/articles";
import { DAILY_TOPIC_BLUEPRINTS } from "./daily-blueprints";
import { generateDailyBlogPair } from "./generate-daily-blog-pair";

const LOCK_MAX_AGE_MS = 15 * 60 * 1000;

function acquireLock(lockPath: string): boolean {
  try {
    if (existsSync(lockPath)) {
      const age = Date.now() - statSync(lockPath).mtimeMs;
      if (age > LOCK_MAX_AGE_MS) {
        unlinkSync(lockPath);
      }
    }
    const fd = openSync(lockPath, "wx");
    closeSync(fd);
    return true;
  } catch {
    return false;
  }
}

function releaseLock(lockPath: string) {
  try {
    if (existsSync(lockPath)) unlinkSync(lockPath);
  } catch {
    // Ignore cleanup errors
  }
}

function logToFile(message: string) {
  const rootDir = process.cwd();
  const reportsDir = join(rootDir, "reports");
  if (!existsSync(reportsDir)) mkdirSync(reportsDir, { recursive: true });
  const logPath = join(reportsDir, "daily-runner.log");
  const timestamp = new Date().toISOString();
  appendFileSync(logPath, `[${timestamp}] ${message}\n`, "utf8");
}

async function main() {
  const args = process.argv.slice(2);
  const slotArg = args.find((a) => a.startsWith("--slot="))?.split("=")[1];
  const dryRun = args.includes("--dry-run");
  const force = args.includes("--force");

  console.log("═════════════════════════════════════════════════════════════════");
  console.log("  MOTEUR ÉDITORIAL & RÉINDEXATION AUTONOME — GRANMED.STORE");
  console.log("  Cadence 2 Articles/Jour (FR + EN) · Standard SGA™ · 100% S+");
  console.log("═════════════════════════════════════════════════════════════════\n");

  const now = new Date();
  const currentHour = now.getHours();
  const todayStr = now.toISOString().slice(0, 10);

  let selectedSlot: "matin" | "apres-midi" = "matin";
  if (slotArg === "matin" || slotArg === "apres-midi") {
    selectedSlot = slotArg;
  } else {
    selectedSlot = currentHour >= 13 ? "apres-midi" : "matin";
  }

  const reportsDir = join(process.cwd(), "reports");
  if (!existsSync(reportsDir)) mkdirSync(reportsDir, { recursive: true });
  const lockPath = join(reportsDir, "daily-runner.lock");

  if (!dryRun && !acquireLock(lockPath)) {
    const busyMsg = "⏳ Une autre instance du moteur quotidien est déjà en cours d'exécution. Arrêt propre.";
    console.log(busyMsg);
    logToFile(busyMsg);
    return;
  }

  try {
    const startMsg = `RUNNER DÉCLENCHÉ | Créneau: [${selectedSlot.toUpperCase()}] | Date: ${todayStr} | Heure: ${now.toLocaleTimeString()}`;
    console.log(`⏰ ${startMsg}`);
    logToFile(startMsg);

    const publishedArticles = getAllBlogArticles();
    const publishedPairIds = new Set(publishedArticles.map((a) => a.pairId));
    console.log(`📚 ${publishedArticles.length} articles actuellement actifs dans le blog Granmed.`);

    // Vérifier si une publication a déjà été effectuée aujourd'hui (cadence stricte 2 articles/jour)
    const publishedToday = publishedArticles.filter((a) => a.publishedAt === todayStr);
    console.log(`ℹ️ ${publishedToday.length} article(s) déjà publié(s) aujourd'hui (${todayStr}).`);

    if (publishedToday.length >= 2 && !force && !dryRun) {
      const quotaMsg = `✅ Quota quotidien déjà atteint pour ${todayStr} (${publishedToday.length} articles publiés : 1 FR + 1 EN). Aucun doublon généré.`;
      console.log(quotaMsg);
      logToFile(quotaMsg);
      return;
    }

    const nextBlueprint = DAILY_TOPIC_BLUEPRINTS.find(
      (b) => !publishedPairIds.has(b.pairId)
    );

    if (!nextBlueprint) {
      const msg = "ℹ️ Tous les blueprints de la banque éditoriale actuelle sont déjà publiés. Vérification de routine...";
      console.log(msg);
      logToFile(msg);
      const res = await generateDailyBlogPair();
      console.log(res.message);
      logToFile(`RÉSULTAT ROUTINE: ${res.message}`);
      return;
    }

    console.log(`🎯 Prochaine paire ciblée : [${nextBlueprint.pairId}]`);
    console.log(`   - Article FR : /fr/blog/${nextBlueprint.fr.slug}`);
    console.log(`   - Article EN : /en/blog/${nextBlueprint.en.slug}`);
    console.log(`   - Mot-clé FR : "${nextBlueprint.fr.primaryKeyword}"`);
    console.log(`   - Mot-clé EN : "${nextBlueprint.en.primaryKeyword}"`);

    if (dryRun) {
      console.log("\n🧪 Mode DRY-RUN activé : aucune modification n'a été apportée.");
      logToFile("MODE DRY-RUN : Simulation achevée.");
      return;
    }

    console.log("\n🚀 Lancement du pipeline complet (Génération + Double Vérification + GSC)...");
    logToFile(`Lancement génération paire : ${nextBlueprint.pairId}`);
    const result = await generateDailyBlogPair(nextBlueprint.pairId);

    if (!result.success) {
      const errMsg = `ÉCHEC CRITIQUE sur la paire ${nextBlueprint.pairId} : ${result.message}`;
      console.error(`\n❌ ${errMsg}`);
      logToFile(`ERREUR: ${errMsg}`);
      process.exitCode = 1;
      return;
    }

    const successMsg = `SUCCÈS: Paire ${result.pairId} publiée avec succès. FR: ${result.frSlug} | EN: ${result.enSlug}`;
    logToFile(successMsg);

    console.log("\n═════════════════════════════════════════════════════════════════");
    console.log("  🎉 SUCCÈS COMPLET DU CYCLE QUOTIDIEN !");
    console.log(`  Paire publiée : ${result.pairId}`);
    console.log(`  FR : https://www.granmed.store/fr/blog/${result.frSlug}`);
    console.log(`  EN : https://www.granmed.store/en/blog/${result.enSlug}`);
    console.log("  Double vérification : 100% CONFORME (5/5 PASS)");
    console.log("  Google Search Console : Sitemap soumis et inspection effectuée");
    console.log("  Journalisation : Enregistrée dans reports/daily-runner.log");
    console.log("═════════════════════════════════════════════════════════════════\n");
  } finally {
    if (!dryRun) releaseLock(lockPath);
  }
}

main().catch((err) => {
  const errDetail = err instanceof Error ? err.stack || err.message : String(err);
  console.error("Erreur fatale auto-daily-runner :", err);
  logToFile(`EXCEPTION NON GÉRÉE: ${errDetail}`);
  process.exit(1);
});
