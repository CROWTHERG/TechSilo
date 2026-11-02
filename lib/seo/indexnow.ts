const SITE_HOST = 'techsilo.world'
const INDEXNOW_KEY = process.env.INDEXNOW_KEY || '8a3f2c1e9b4d7e6f5a0c8b2d1e4f7a9'

export function getIndexNowKey(): string {
  return INDEXNOW_KEY
}

export async function pingIndexNow(urls: string[]): Promise<{ ok: boolean; status?: number }> {
  if (!urls.length) return { ok: true }

  try {
    const response = await fetch('https://api.indexnow.org/indexnow', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json; charset=utf-8' },
      body: JSON.stringify({
        host: SITE_HOST,
        key: INDEXNOW_KEY,
        keyLocation: `https://${SITE_HOST}/${INDEXNOW_KEY}.txt`,
        urlList: urls,
      }),
    })

    return { ok: response.ok, status: response.status }
  } catch (error) {
    console.error('IndexNow ping failed:', error)
    return { ok: false }
  }
}
