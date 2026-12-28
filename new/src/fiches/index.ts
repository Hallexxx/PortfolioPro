/** Genere par scripts/sync-fiches.mjs. */
export const ficheSlugs = ["marginalia","redite","mine-de-rien","a-tatons","sourdine","sellerine","demontoir","praetor","nidovya-vr"] as const
export type FicheSlug = (typeof ficheSlugs)[number]
export type FicheSummary = { name: string; kind: string; title: string; lead: string; status: string }
/** Polices de chaque application. */
export const ficheFonts: Record<FicheSlug, string> = {
  "marginalia": "https://fonts.googleapis.com/css2?family=Courier+Prime:wght@400;700&family=Gloock&family=Literata:opsz,wght@7..72,400;7..72,600&display=swap",
  "redite": "https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..900&family=Atkinson+Hyperlegible+Next:wght@400;700&display=swap",
  "mine-de-rien": "https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@50..150,400..900&family=Atkinson+Hyperlegible+Next:wght@400;700&display=swap",
  "a-tatons": "https://fonts.googleapis.com/css2?family=Overpass:wght@400;600;850&display=swap",
  "sourdine": "https://fonts.googleapis.com/css2?family=M+PLUS+Rounded+1c:wght@400;500;700;800&display=swap",
  "sellerine": "https://fonts.googleapis.com/css2?family=Anybody:wdth,wght@100..150,500..800&family=Instrument+Sans:wght@400;600;700&display=swap",
  "demontoir": "https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@500;600;700&family=Familjen+Grotesk:wght@400;600;700&display=swap",
  "praetor": "https://fonts.googleapis.com/css2?family=Literata:opsz,wght@7..72,400;7..72,600&family=Public+Sans:wght@400;600;700&display=swap",
  "nidovya-vr": "https://fonts.googleapis.com/css2?family=Atkinson+Hyperlegible+Next:wght@400;700&family=Grandstander:wght@500;700&display=swap"
}
