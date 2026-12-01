// Verification helper: loads each screen in the overlay iframe and runs audit().
// Usage (on overlay.html): const { runAll } = await import('/docs/verification/run-audit.js'); await runAll()
import { audit } from './audit.js';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

export async function runScreen(screen) {
  const url = new URL(location.href);
  url.searchParams.set('screen', screen);
  url.searchParams.set('mode', 'app');
  const frame = document.getElementById('app');
  history.replaceState(null, '', url);
  document.title = '';
  frame.src = '/?' + Date.now();
  for (let i = 0; i < 60 && !document.title.startsWith('ready'); i++) await wait(100);
  return audit(screen, frame.contentDocument, url.searchParams.get('theme') === 'dark' ? 'dark' : 'light');
}

const verdict = (r) => {
  if (r.result === 'MISSING') return 'FAIL';
  if (r.styleIssues && r.styleIssues !== 'ok') return 'FAIL';
  if (r.maxDelta === undefined || r.maxDelta <= 1) return 'PASS';
  return r.maxDelta <= 3 ? 'WARN' : 'FAIL';
};

export async function runAll() {
  const out = {};
  for (const s of ['home', 'search-default', 'search-noresult', 'chat']) {
    out[s] = (await runScreen(s)).map((r) => ({ ...r, verdict: verdict(r) }));
  }
  return out;
}
