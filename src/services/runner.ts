import { CONFORMANCE_CASES } from './cases.js'
import { ConformanceResult, ConformanceReport, Badge } from '../types.js'

export async function runConformance(verifierUrl: string): Promise<ConformanceReport> {
  const start = Date.now()
  const results: ConformanceResult[] = []

  for (const testCase of CONFORMANCE_CASES) {
    const caseStart = Date.now()
    try {
      const resp = await fetch(`${verifierUrl}${testCase.request.path}`, {
        method: testCase.request.method,
        headers: testCase.request.headers,
        body: testCase.request.body,
      })

      const actualStatus = resp.status
      const body = await resp.json().catch(() => ({})) as any
      const actualDecision = body.code === 'verification_failed' || body.code === 'invalid_request'
        ? 'refuse'
        : resp.ok ? 'accept' : 'refuse'

      const passed = actualStatus === testCase.expected.status &&
        actualDecision === testCase.expected.decision

      results.push({
        caseId: testCase.id,
        caseName: testCase.name,
        passed,
        actualStatus,
        actualDecision,
        expectedStatus: testCase.expected.status,
        expectedDecision: testCase.expected.decision,
        latencyMs: Date.now() - caseStart,
      })
    } catch (error) {
      results.push({
        caseId: testCase.id,
        caseName: testCase.name,
        passed: false,
        actualStatus: 0,
        actualDecision: 'error',
        expectedStatus: testCase.expected.status,
        expectedDecision: testCase.expected.decision,
        latencyMs: Date.now() - caseStart,
        error: String(error),
      })
    }
  }

  const passed = results.filter(r => r.passed).length
  const failed = results.filter(r => !r.passed).length

  return {
    id: crypto.randomUUID(),
    verifierUrl,
    totalCases: CONFORMANCE_CASES.length,
    passed,
    failed,
    results,
    startedAt: new Date(start).toISOString(),
    completedAt: new Date().toISOString(),
    durationMs: Date.now() - start,
  }
}

export function generateBadge(report: ConformanceReport): Badge {
  const pct = Math.round((report.passed / report.totalCases) * 100)
  return {
    label: 'TAP Conformant',
    message: `${report.passed}/${report.totalCases}`,
    color: pct === 100 ? 'brightgreen' : pct >= 80 ? 'yellow' : 'red',
  }
}