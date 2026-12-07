import type { UseCasePage } from "../use-cases/list.ts"

/** The drawings MenuArt.astro has: one per use-case page, moving house and spare Mac minis. */
export type MenuArtKind = UseCasePage | "migrate" | "minis"
