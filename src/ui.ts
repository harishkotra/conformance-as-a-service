export const DASHBOARD_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>Visa CLI Conformance</title>
<style>
  :root {
    --visa-blue: #1a1f71;
    --visa-gold: #f7b600;
    --bg: #f1f5f9;
    --card: #ffffff;
    --text: #0f172a;
    --muted: #64748b;
    --border: #e2e8f0;
    --pass: #16a34a;
    --fail: #dc2626;
    --ease-out: cubic-bezier(0.23, 1, 0.32, 1);
  }
  * { box-sizing: border-box; }
  body { margin: 0; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; background: var(--bg); color: var(--text); }
  header { background: var(--visa-blue); color: white; padding: 20px 24px; display: flex; align-items: center; gap: 16px; }
  header .logo { font-weight: 800; font-size: 20px; letter-spacing: 0.5px; }
  header .logo span { color: var(--visa-gold); }
  header .sub { font-size: 13px; opacity: 0.8; margin-left: auto; }
  main { max-width: 960px; margin: 24px auto; padding: 0 24px; }
  .card { background: var(--card); border-radius: 12px; padding: 24px; margin-bottom: 20px; box-shadow: 0 1px 3px rgba(0,0,0,0.06); border: 1px solid var(--border); }
  h2 { margin: 0 0 12px; font-size: 18px; }
  label { display: block; font-size: 13px; font-weight: 600; color: var(--muted); margin-bottom: 6px; }
  input { width: 100%; padding: 12px 14px; border-radius: 8px; border: 1px solid var(--border); font-size: 14px; transition: border-color 160ms var(--ease-out); }
  input:focus { outline: none; border-color: var(--visa-blue); }
  .row { display: flex; gap: 12px; align-items: center; margin-top: 12px; }
  button { padding: 12px 20px; border-radius: 8px; border: none; background: var(--visa-blue); color: white; font-weight: 600; cursor: pointer; transition: transform 160ms var(--ease-out), background 160ms var(--ease-out); }
  button:hover { background: #151a5e; }
  button:active { transform: scale(0.97); }
  button:disabled { opacity: 0.5; cursor: not-allowed; }
  .status { font-size: 13px; color: var(--muted); }
  .summary { display: flex; gap: 24px; margin: 12px 0; font-size: 15px; }
  .summary strong { color: var(--visa-blue); }
  .badge { display: inline-block; padding: 6px 14px; border-radius: 999px; font-weight: 700; font-size: 13px; color: white; }
  .badge.green { background: var(--pass); }
  .badge.red { background: var(--fail); }
  .badge.grey { background: #64748b; }
  table { width: 100%; border-collapse: collapse; margin-top: 12px; font-size: 13px; }
  th, td { padding: 10px 12px; border-bottom: 1px solid var(--border); text-align: left; }
  th { background: #f8fafc; font-weight: 600; color: var(--muted); }
  tr:hover td { background: #f8fafc; }
  .pass { color: var(--pass); font-weight: 600; }
  .fail { color: var(--fail); font-weight: 600; }
  .muted { color: var(--muted); font-size: 13px; }
  .hidden { display: none; }
  .fade-in { animation: fadeIn 300ms var(--ease-out); }
  @keyframes fadeIn { from { opacity: 0; transform: translateY(4px); } to { opacity: 1; transform: translateY(0); } }
  .report-item { padding: 8px 0; border-bottom: 1px solid var(--border); font-size: 13px; }
  .report-item a { color: var(--visa-blue); text-decoration: none; font-weight: 600; }
  .report-item a:hover { text-decoration: underline; }
  .spinner { display: inline-block; width: 14px; height: 14px; border: 2px solid #cbd5e1; border-top-color: var(--visa-blue); border-radius: 50%; animation: spin 0.8s linear infinite; vertical-align: middle; margin-right: 6px; }
  @keyframes spin { to { transform: rotate(360deg); } }
</style>
</head>
<body>
  <header>
    <div class="logo">VISA<span>CLI</span></div>
    <div class="sub">Conformance-as-a-Service</div>
  </header>
  <main>
    <div class="card">
      <h2>What this app does</h2>
      <p>Conformance-as-a-Service runs the full set of TAP (Trusted Agent Protocol) test cases against your verifier endpoint and produces a pass/fail report with a shareable badge. It helps you prove your integration is conformant before going live.</p>
      <h3 style="margin:16px 0 8px; font-size:15px;">Accepted verifier URLs</h3>
      <ul style="margin:0; padding-left:20px; line-height:1.6;">
        <li><strong>HTTPS public endpoints</strong> — your production verifier (recommended)</li>
        <li><strong>HTTP localhost / LAN URLs</strong> — for local development (e.g. <code>http://localhost:3000</code>)</li>
        <li><strong>Any URL exposing the TAP verify endpoints</strong> — <code>/verify</code>, <code>/keys/:id</code>, etc.</li>
      </ul>
      <p class="muted" style="margin-top:12px;">The runner sends all 94 conformance cases as signed requests and compares your responses to expected outcomes. No credentials required — uses published test values.</p>
    </div>

    <div class="card">
      <h2>How it works</h2>
      <ol style="margin:0; padding-left:20px; line-height:1.7;">
        <li><strong>Enter your verifier URL</strong> above and click Run Conformance.</li>
        <li><strong>The runner loads</strong> the 94 TAP conformance cases (published test vectors).</li>
        <li><strong>Each case is sent</strong> to your endpoint as a signed request.</li>
        <li><strong>Responses are compared</strong> against expected accept/refuse/unable-to-check outcomes.</li>
        <li><strong>A report + badge</strong> are generated and stored for sharing.</li>
      </ol>
    </div>

    <div class="card">
      <h2>Run Conformance</h2>
      <label for="url">Verifier URL</label>
      <input id="url" placeholder="https://your-verifier.example.com" />
      <div class="row">
        <button id="runBtn">Run Conformance</button>
        <span id="status" class="status"></span>
      </div>
    </div>

    <div id="result" class="card hidden fade-in">
      <h2>Result</h2>
      <div class="summary" id="summary"></div>
      <div id="badgeWrap" style="margin-bottom:12px;"></div>
      <h3 style="margin:16px 0 8px; font-size:15px;">Per-case breakdown</h3>
      <table>
        <thead><tr><th>Case</th><th>Expected</th><th>Actual</th><th>Status</th></tr></thead>
        <tbody id="cases"></tbody>
      </table>
    </div>

    <div class="card">
      <h2>Recent Reports</h2>
      <div id="reports" class="muted">Loading…</div>
    </div>
  </main>

<footer style="text-align:center; padding: 24px; color: var(--muted); font-size: 13px;">
    Built by <a href="https://harishkotra.me" style="color: var(--visa-blue); text-decoration: none; font-weight: 600;">Harish Kotra</a> · <a href="https://dailybuild.xyz" style="color: var(--visa-blue); text-decoration: none; font-weight: 600;">Checkout my other builds</a>
  </footer>

  <script>
async function loadReports() {
  const res = await fetch('/reports')
  const data = await res.json()
  const el = document.getElementById('reports')
  if (!data.reports || data.reports.length === 0) { el.textContent = 'No reports yet.'; return }
  el.innerHTML = data.reports.map(r =>
    \`<div class="report-item"><a href="/reports/\${r.id}">\${r.id}</a> <span class="muted">— \${r.verifierUrl} — \${r.passed}/\${r.totalCases} passed</span></div>\`
  ).join('')
}

async function run() {
  const url = document.getElementById('url').value.trim()
  if (!url) { alert('Enter a verifier URL'); return }
  const btn = document.getElementById('runBtn')
  const status = document.getElementById('status')
  btn.disabled = true
  status.innerHTML = '<span class="spinner"></span>Running…'
  document.getElementById('result').classList.add('hidden')
  try {
    const res = await fetch('/run', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ verifierUrl: url }) })
    const data = await res.json()
    status.textContent = ''
    const resultEl = document.getElementById('result')
    resultEl.classList.remove('hidden')
    const color = data.failed === 0 ? 'green' : (data.passed > 0 ? 'grey' : 'red')
    document.getElementById('summary').innerHTML = \`
      <div><strong>Total</strong><br>\${data.totalCases}</div>
      <div><strong>Passed</strong><br>\${data.passed}</div>
      <div><strong>Failed</strong><br>\${data.failed}</div>
      <div><strong>Duration</strong><br>\${data.durationMs}ms</div>
    \`
    document.getElementById('badgeWrap').innerHTML = \`<span class="badge \${color}">TAP Conformant: \${data.passed}/\${data.totalCases}</span>\`
    const rep = await fetch('/reports/' + data.id)
    const full = await rep.json()
    const rows = (full.cases || []).map(c => \`<tr><td>\${c.id || c.name}</td><td>\${c.expected}</td><td>\${c.actual}</td><td class="\${c.pass ? 'pass' : 'fail'}">\${c.pass ? 'PASS' : 'FAIL'}</td></tr>\`).join('')
    document.getElementById('cases').innerHTML = rows || '<tr><td colspan="4" class="muted">No case details</td></tr>'
    loadReports()
  } catch (e) {
    status.textContent = 'Error: ' + e.message
  } finally {
    btn.disabled = false
  }
}

document.getElementById('runBtn').addEventListener('click', run)
loadReports()
</script>
</body>
</html>`
