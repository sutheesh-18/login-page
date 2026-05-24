// ── Tab switching ──
function switchTab(tab) {
  const isLogin = tab === 'login';
  document.getElementById('form-login').classList.toggle('hidden', !isLogin);
  document.getElementById('form-signup').classList.toggle('hidden', isLogin);
  document.getElementById('tab-login').classList.toggle('tab--active', isLogin);
  document.getElementById('tab-signup').classList.toggle('tab--active', !isLogin);
  document.getElementById('tab-login').setAttribute('aria-selected', isLogin);
  document.getElementById('tab-signup').setAttribute('aria-selected', !isLogin);
}

// ── Password visibility ──
function togglePassword(id, btn) {
  const input = document.getElementById(id);
  const isText = input.type === 'text';
  input.type = isText ? 'password' : 'text';
  btn.style.color = isText ? '' : 'var(--ink)';
}

// ── Password strength ──
function checkStrength(val) {
  const fill = document.getElementById('strength-fill');
  const label = document.getElementById('strength-label');
  if (!val) { fill.style.width = '0'; label.textContent = ''; return; }

  let score = 0;
  if (val.length >= 8)  score++;
  if (val.length >= 12) score++;
  if (/[A-Z]/.test(val)) score++;
  if (/[0-9]/.test(val)) score++;
  if (/[^A-Za-z0-9]/.test(val)) score++;

  const levels = [
    { pct: '20%', color: '#e74c3c', text: 'Weak' },
    { pct: '40%', color: '#e67e22', text: 'Fair' },
    { pct: '60%', color: '#f1c40f', text: 'Moderate' },
    { pct: '80%', color: '#2ecc71', text: 'Strong' },
    { pct: '100%', color: '#27ae60', text: 'Very strong' },
  ];

  const lvl = levels[Math.min(score - 1, 4)] || levels[0];
  fill.style.width = lvl.pct;
  fill.style.background = lvl.color;
  label.textContent = lvl.text;
  label.style.color = lvl.color;
}

// ── Username check (simulated) ──
const takenUsernames = ['admin', 'user', 'test', 'lumina', 'root'];

function checkUsername(input) {
  const status = document.getElementById('username-status');
  const val = input.value.trim().toLowerCase();
  if (!val) { status.textContent = ''; return; }

  setTimeout(() => {
    if (takenUsernames.includes(val)) {
      status.textContent = '✗ Taken';
      status.style.color = 'var(--danger, #c0392b)';
    } else if (val.length < 3) {
      status.textContent = 'Too short';
      status.style.color = 'var(--ink-faint, #a09a95)';
    } else {
      status.textContent = '✓ Available';
      status.style.color = 'var(--success, #2d7d46)';
    }
  }, 300);
}

// ── Toast ──
function showToast(msg, type = '') {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.className = 'toast' + (type ? ' ' + type : '');
  void t.offsetWidth; // reflow
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3000);
}

// ── Login handler ──
function handleLogin() {
  const username = document.getElementById('login-username').value.trim();
  const password = document.getElementById('login-password').value;

  if (!username) return showToast('Please enter your username or email.', 'error');
  if (!password)  return showToast('Please enter your password.', 'error');

  // Simulate network delay
  const btn = document.querySelector('#form-login .btn-primary');
  btn.innerHTML = '<span>Signing in…</span>';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<span>Sign in</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    btn.disabled = false;
    showToast('✓ Welcome back! Redirecting…', 'success');
  }, 1200);
}

// ── Signup handler ──
function handleSignup() {
  const first    = document.getElementById('signup-firstname').value.trim();
  const last     = document.getElementById('signup-lastname').value.trim();
  const username = document.getElementById('signup-username').value.trim();
  const email    = document.getElementById('signup-email').value.trim();
  const password = document.getElementById('signup-password').value;
  const terms    = document.getElementById('terms').checked;

  if (!first || !last)  return showToast('Please enter your full name.', 'error');
  if (!username)         return showToast('Please choose a username.', 'error');
  if (username.length < 3) return showToast('Username must be at least 3 characters.', 'error');
  if (!email || !email.includes('@')) return showToast('Please enter a valid email.', 'error');
  if (password.length < 8) return showToast('Password must be at least 8 characters.', 'error');
  if (!terms) return showToast('Please accept the terms to continue.', 'error');

  const btn = document.querySelector('#form-signup .btn-primary');
  btn.innerHTML = '<span>Creating account…</span>';
  btn.disabled = true;

  setTimeout(() => {
    btn.innerHTML = '<span>Create account</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>';
    btn.disabled = false;
    showToast(`✓ Account created! Welcome, ${first}.`, 'success');
  }, 1400);
}

// ── Social ──
function handleSocial(provider) {
  showToast(`Connecting to ${provider}…`);
}

// ── Input: show/hide icon based on presence ──
document.querySelectorAll('.input-wrap input').forEach(inp => {
  if (!inp.previousElementSibling || !inp.previousElementSibling.classList.contains('input-icon')) {
    inp.style.paddingLeft = '14px';
  }
});
