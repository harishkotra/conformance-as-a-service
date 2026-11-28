import { Hono } from 'hono'
import type { Context } from 'hono'
import { runConformance, generateBadge } from './services/runner.js'
import { DASHBOARD_HTML } from './ui.js'

const app = new Hono()

// In-memory report store
const reports = new Map<string, any>()

app.get('/health', (c: Context) =>
  c.json({ status: 'ok', timestamp: new Date().toISOString(), version: '0.1.0' })
)

// Run conformance against a verifier URL
app.post('/run', async (c: Context) => {
  const body = await c.req.json()
  const verifierUrl = body.verifierUrl

  if (!verifierUrl) {
    return c.json({ code: 'invalid_request', detail: 'Missing verifierUrl' }, 400)
  }

  const report = await runConformance(verifierUrl)
  reports.set(report.id, report)

  const badge = generateBadge(report)

  return c.json({
    id: report.id,
    verifierUrl: report.verifierUrl,
    totalCases: report.totalCases,
    passed: report.passed,
    failed: report.failed,
    durationMs: report.durationMs,
    badge,
    reportUrl: `/reports/${report.id}`,
  })
})

// Get a report
app.get('/reports/:id', async (c: Context) => {
  const id = c.req.param('id') as string
  const report = reports.get(id)

  if (!report) {
    return c.json({ code: 'not_found', detail: `Report ${id} not found` }, 404)
  }

  return c.json(report)
})

// Badge endpoint (shields.io compatible)
app.get('/badge/:id', async (c: Context) => {
  const id = c.req.param('id') as string
  const report = reports.get(id)

  if (!report) {
    return c.json({ label: 'TAP Conformant', message: 'unknown', color: 'lightgrey' })
  }

  const badge = generateBadge(report)
  return c.json(badge)
})

// List all reports
app.get('/reports', async (c: Context) => {
  const allReports = Array.from(reports.values()).map((r: any) => ({
    id: r.id,
    verifierUrl: r.verifierUrl,
    totalCases: r.totalCases,
    passed: r.passed,
    failed: r.failed,
    completedAt: r.completedAt,
  }))
  return c.json({ reports: allReports })
})

// Get conformance cases (for reference)
app.get('/cases', async (c: Context) => {
  const { CONFORMANCE_CASES } = await import('./services/cases.js')
  return c.json({ cases: CONFORMANCE_CASES, total: CONFORMANCE_CASES.length })
})

// Dashboard UI
app.get('/', (c: Context) => c.html(DASHBOARD_HTML))
app.get('/dashboard', (c: Context) => c.html(DASHBOARD_HTML))

export default app