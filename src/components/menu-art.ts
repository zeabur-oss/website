import type { UseCasePage } from "../use-cases/list.ts"

/** The drawings MenuArt.astro has: one per use-case page, and spare Mac minis. */
export type MenuArtKind = UseCasePage | "minis"
