import type { APIRoute, GetStaticPaths } from "astro"
import { brandFiles } from "../../brand/kit.ts"

const files = await brandFiles()

export const getStaticPaths = (() =>
  [...files.keys()].map((file) => ({ params: { file } }))) satisfies GetStaticPaths

export const GET: APIRoute = ({ params }) => {
  const data = files.get(String(params.file))
  return data ? new Response(new Uint8Array(data)) : new Response(null, { status: 404 })
}
