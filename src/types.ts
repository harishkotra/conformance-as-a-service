export interface ConformanceCase {
  id: string
  name: string
  description: string
  request: {
    method: string
    path: string
    headers: Record<string, string>
    body?: string
  }
  expected: {
    status: number
    decision: 'accept' | 'refuse' | 'unable'
    reason?: string
  }
}

export interface ConformanceResult {
  caseId: string
  caseName: string
  passed: boolean
  actualStatus: number
  actualDecision: string
  expectedStatus: number
  expectedDecision: string
  latencyMs: number
  error?: string
}

export interface ConformanceReport {
  id: string
  verifierUrl: string
  totalCases: number
  passed: number
  failed: number
  results: ConformanceResult[]
  startedAt: string
  completedAt: string
  durationMs: number
}

export interface Badge {
  label: string
  message: string
  color: string
}