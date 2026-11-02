import fs from 'fs'
import path from 'path'

const SCOPES = ['https://www.googleapis.com/auth/webmasters.readonly']

/**
 * Fetch search analytics (top queries) for a site using a service account JSON.
 * Provide credentials via `GOOGLE_SERVICE_ACCOUNT_JSON` (path or raw JSON string).
 */
export async function fetchSearchAnalytics({
  siteUrl,
  startDate,
  endDate,
  dimensions = ['query'],
  rowLimit = 100,
}: {
  siteUrl: string
  startDate: string
  endDate: string
  dimensions?: string[]
  rowLimit?: number
}) {
  const raw = process.env.GOOGLE_SERVICE_ACCOUNT_JSON

  // Support three modes:
  // 1) Raw JSON string in `GOOGLE_SERVICE_ACCOUNT_JSON`
  // 2) File path in `GOOGLE_SERVICE_ACCOUNT_JSON`
  // 3) Application Default Credentials (ADC) when env var is not provided
  // Load googleapis dynamically so projects without the dependency still build.
  let google: any
  try {
    // eslint-disable-next-line @typescript-eslint/no-var-requires
    google = require('googleapis').google
  } catch (err) {
    throw new Error('googleapis package is not installed. Install it or disable GSC monitoring.')
  }

  let authClient: any
  if (raw) {
    let key: any
    try {
      if (raw.trim().startsWith('{')) key = JSON.parse(raw)
      else key = JSON.parse(fs.readFileSync(path.resolve(raw), 'utf8'))
    } catch (err) {
      throw new Error('Failed to parse service account JSON: ' + String(err))
    }
    authClient = new google.auth.JWT({
      email: key.client_email,
      key: key.private_key,
      scopes: SCOPES,
    })
  } else {
    // Fallback: use Application Default Credentials (gcloud auth application-default login)
    authClient = await google.auth.getClient({ scopes: SCOPES })
  }

  const webmasters = google.webmasters({ version: 'v3', auth: authClient })

  // The Search Console API expects a site URL exactly as verified (e.g. 'https://www.techsilo.world')
  const res = await webmasters.searchanalytics.query({
    siteUrl,
    requestBody: {
      startDate,
      endDate,
      dimensions,
      rowLimit,
    },
  })

  return res.data
}

export function saveGscData(filename: string, data: unknown) {
  const dir = path.join(process.cwd(), 'data', 'gsc')
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, filename), JSON.stringify(data, null, 2), 'utf8')
}

export default { fetchSearchAnalytics, saveGscData }
