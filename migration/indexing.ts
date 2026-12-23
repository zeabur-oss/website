/** Only standalone HTML blog posts belong in search, not the memorial or duplicate Markdown. */
export function noindexArchive(path: string) {
  const archive = path.match(/^\/(?:[a-z]{2}-[A-Z]{2}\/)?archive(\/.*|$)/)
  return !!archive && !/^\/blog\/[\w-]+\/?$/.test(archive[1] ?? "")
}
