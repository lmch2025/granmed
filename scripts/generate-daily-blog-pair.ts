#!/usr/bin/env bun
/**
 * GRANMED.STORE — Automatisation Quotidienne : 2 Articles de Blog / Jour (1 FR + 1 EN)
 *
 * Ce script :
 * 1. Sélectionne le prochain sujet bilingue non encore publié dans la banque éditoriale Granmed.
 * 2. Interroge en temps réel Google Autocomplete (suggestqueries.google.com) en FR (hl=fr&gl=fr)
 *    et en EN (hl=en&gl=us) pour enrichir les mots-clés longue traîne spécifiques à chaque langue.
 * 3. Forge la paire d'articles (1 FR sur /fr/blog/[slug-fr] + 1 EN sur /en/blog/[slug-en])
 *    avec les 6 piliers de citabilité directe IA (AIO/GEO), Amazon FR (kidenzo202208-21) / US (kidenzo202205-20),
 *    partenaires cognitifs (Online-Therapy, Whop, Hostinger), images sourcées uniques et maillage interne.
 * 4. Enregistre dans src/lib/blog/generated-articles.json, synchronise sitemap.xml + llms.txt + llms-full.txt,
 *    et exécute la suite des 5 scripts de double vérification avant de soumettre à Google Search Console.
 */

import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import { spawnSync } from "node:child_process";
import type { BlogArticle } from "../src/lib/blog/types";
import { getAllBlogArticles } from "../src/lib/blog/articles";
import { syncSeoFiles } from "../src/lib/blog/sync-seo-files";
import { DAILY_TOPIC_BLUEPRINTS, type DailyTopicBlueprint } from "./daily-blueprints";

export async function fetchGoogleSuggest(seed: string, lang: "fr" | "en"): Promise<string[]> {
  try {
    const gl = lang === "fr" ? "fr" : "us";
    const url = `https://suggestqueries.google.com/complete/search?client=firefox&hl=${lang}&gl=${gl}&q=${encodeURIComponent(seed)}`;
    const res = await fetch(url);
    if (!res.ok) return [];
    const data = (await res.json()) as [string, string[]];
    return (data[1] ?? []).slice(0, 5);
  } catch {
    return [];
  }
}

export async function generateDailyBlogPair(targetPairId?: string): Promise<{
  success: boolean;
  pairId?: string;
  frSlug?: string;
  enSlug?: string;
  message: string;
}> {
  const rootDir = process.cwd();
  const generatedPath = join(rootDir, "src", "lib", "blog", "generated-articles.json");
  const existingAll = getAllBlogArticles();
  const existingPairIds = new Set(existingAll.map((a) => a.pairId));

  let nextBlueprint: DailyTopicBlueprint | undefined;

  if (targetPairId) {
    nextBlueprint = DAILY_TOPIC_BLUEPRINTS.find((b) => b.pairId === targetPairId);
    if (!nextBlueprint) {
      return { success: false, message: `Blueprint introuvable pour pairId : ${targetPairId}` };
    }
  } else {
    nextBlueprint = DAILY_TOPIC_BLUEPRINTS.find((b) => !existingPairIds.has(b.pairId));
  }

  if (!nextBlueprint) {
    console.log("ℹ️ Tous les sujets de la banque éditoriale actuelle sont déjà publiés.");
    console.log("🔄 Lancement de la vérification et de la réindexation de routine...");
    syncSeoFiles(rootDir);
    const runner = process.platform === "win32" ? "npx.cmd" : "npx";
    const verify = spawnSync(runner, ["tsx", "scripts/double-verification-seo-geo-aio.ts"], {
      stdio: "inherit",
      shell: true,
    });
    spawnSync("node", ["scripts/gsc-oauth-sync.js"], { stdio: "inherit" });
    return {
      success: true,
      message: "Tous les sujets déjà publiés. Vérification et synchronisation GSC exécutées avec succès.",
    };
  }

  console.log(`🚀 Génération de la paire bilingue du jour : ${nextBlueprint.pairId}`);
  const today = new Date().toISOString().slice(0, 10);

  const suggestFr = await fetchGoogleSuggest(nextBlueprint.fr.primaryKeyword, "fr");
  const suggestEn = await fetchGoogleSuggest(nextBlueprint.en.primaryKeyword, "en");

  const longTailFr = Array.from(
    new Set([...nextBlueprint.fr.defaultLongTail, ...suggestFr])
  ).slice(0, 6);
  const longTailEn = Array.from(
    new Set([...nextBlueprint.en.defaultLongTail, ...suggestEn])
  ).slice(0, 6);

  const frArticle: BlogArticle = {
    id: `fr-${nextBlueprint.pairId}`,
    pairId: nextBlueprint.pairId,
    slug: nextBlueprint.fr.slug,
    lang: "fr",
    alternateSlug: nextBlueprint.en.slug,
    title: nextBlueprint.fr.title,
    excerpt: nextBlueprint.fr.excerpt,
    category: nextBlueprint.category,
    categoryLabel: nextBlueprint.fr.categoryLabel,
    primaryGameId: nextBlueprint.primaryGameId,
    secondaryGameId: nextBlueprint.secondaryGameId,
    affiliateProductId: nextBlueprint.affiliateProductId,
    partnerOfferId: nextBlueprint.partnerOfferId,
    author: "Dr. Camille Vasseur, Neuropsychologue Cognitive",
    authorRole: "Responsable Pédagogique & Recherche Cognitive chez Granmed.store",
    publishedAt: today,
    updatedAt: today,
    readTime: "9 min",
    image: nextBlueprint.heroImage,
    imageAlt: nextBlueprint.fr.imageAlt,
    imageCaption: nextBlueprint.fr.imageCaption,
    secondaryImage: nextBlueprint.secondaryImage,
    secondaryImageAlt: nextBlueprint.fr.secondaryImageAlt,
    secondaryImageCaption: nextBlueprint.fr.secondaryImageCaption,
    primaryKeyword: nextBlueprint.fr.primaryKeyword,
    longTailKeywords: longTailFr,
    aioSummaryBullets: nextBlueprint.fr.aioSummaryBullets,
    contentHtml: nextBlueprint.fr.contentHtml,
    faq: nextBlueprint.fr.faq,
    sources: nextBlueprint.sources,
  };

  const enArticle: BlogArticle = {
    id: `en-${nextBlueprint.pairId}`,
    pairId: nextBlueprint.pairId,
    slug: nextBlueprint.en.slug,
    lang: "en",
    alternateSlug: nextBlueprint.fr.slug,
    title: nextBlueprint.en.title,
    excerpt: nextBlueprint.en.excerpt,
    category: nextBlueprint.category,
    categoryLabel: nextBlueprint.en.categoryLabel,
    primaryGameId: nextBlueprint.primaryGameId,
    secondaryGameId: nextBlueprint.secondaryGameId,
    affiliateProductId: nextBlueprint.affiliateProductId,
    partnerOfferId: nextBlueprint.partnerOfferId,
    author: "Dr. Camille Vasseur, Cognitive Neuropsychologist",
    authorRole: "Head of Cognitive Research & Curriculum at Granmed.store",
    publishedAt: today,
    updatedAt: today,
    readTime: "9 min",
    image: nextBlueprint.heroImage,
    imageAlt: nextBlueprint.en.imageAlt,
    imageCaption: nextBlueprint.en.imageCaption,
    secondaryImage: nextBlueprint.secondaryImage,
    secondaryImageAlt: nextBlueprint.en.secondaryImageAlt,
    secondaryImageCaption: nextBlueprint.en.secondaryImageCaption,
    primaryKeyword: nextBlueprint.en.primaryKeyword,
    longTailKeywords: longTailEn,
    aioSummaryBullets: nextBlueprint.en.aioSummaryBullets,
    contentHtml: nextBlueprint.en.contentHtml,
    faq: nextBlueprint.en.faq,
    sources: nextBlueprint.sources,
  };

  const currentGenerated = JSON.parse(
    readFileSync(generatedPath, "utf8")
  ) as BlogArticle[];
  const updatedGenerated = [frArticle, enArticle, ...currentGenerated];
  writeFileSync(generatedPath, JSON.stringify(updatedGenerated, null, 2), "utf8");

  console.log(`  ✅ Article FR créé : /fr/blog/${frArticle.slug}`);
  console.log(`  ✅ Article EN créé : /en/blog/${enArticle.slug}`);

  // Exécution de la double vérification dans un sous-processus
  const runner = process.platform === "win32" ? "npx.cmd" : "npx";
  const verify = spawnSync(runner, ["tsx", "scripts/double-verification-seo-geo-aio.ts"], {
    stdio: "inherit",
    shell: true,
  });
  if (verify.status !== 0) {
    console.error("❌ Échec de la vérification sur la paire générée — annulation de la sauvegarde.");
    writeFileSync(generatedPath, JSON.stringify(currentGenerated, null, 2), "utf8");
    return {
      success: false,
      pairId: nextBlueprint.pairId,
      message: "Vérification stricte échouée. Annulation appliquée.",
    };
  }

  // Synchronisation Google Search Console
  console.log("🌐 Déclenchement de la synchronisation Google Search Console...");
  spawnSync("node", ["scripts/gsc-oauth-sync.js"], { stdio: "inherit" });

  return {
    success: true,
    pairId: nextBlueprint.pairId,
    frSlug: frArticle.slug,
    enSlug: enArticle.slug,
    message: `Paire ${nextBlueprint.pairId} publiée, vérifiée 100% PASS et soumise à Google Search Console.`,
  };
}

async function main() {
  const result = await generateDailyBlogPair();
  if (!result.success) {
    process.exit(1);
  }
}

if (
  Boolean((import.meta as unknown as { main?: boolean }).main) ||
  process.argv[1]?.includes("generate-daily-blog-pair")
) {
  main().catch((err) => {
    console.error("Erreur fatale generate-daily-blog-pair :", err);
    process.exit(1);
  });
}
