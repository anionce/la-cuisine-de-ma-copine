const WEB_PROTOCOLS = new Set(["http:", "https:"])
const HAS_PROTOCOL = /^[a-z][a-z0-9+.-]*:/i

export const normalizeSourceUrl = (text: string) => {
  const trimmed = text.trim()
  if (!trimmed) return null
  try {
    const url = new URL(HAS_PROTOCOL.test(trimmed) ? trimmed : `https://${trimmed}`)
    return WEB_PROTOCOLS.has(url.protocol) && url.hostname.includes(".") ? url.toString() : null
  } catch {
    return null
  }
}

export const sourceHost = (url: string) => new URL(url).hostname.replace(/^www\./, "")
