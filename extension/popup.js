const DEFAULTS = {
  readOn: true, readDir: 'flip', sendMode: 'auto', replyOn: true, blockOn: true, replyLang: 'follow', keepAuthors: [], blockedCount: 0,
  provider: 'claude', readModel: 'claude-opus-5-5:fast', replyModel: 'claude-opus-5-5:fast', apiKey: '',
  openaiKey: '', openaiModel: 'gpt-6.2-sol', geminiKey: '', geminiModel: 'gemini-3.8-flash',
  deepseekKey: '', deepseekModel: 'deepseek-flash', customKey: '', customModel: '', customBase: '',
};
const $ = (id) => document.getElementById(id);
const set = (o) => chrome.storage.local.set(o);
const NAMES = { claude: 'Claude', openai: 'GPT', gemini: 'Gemini', deepseek: 'DeepSeek', custom: '自定义' };

function status(text, kind) {
  const el = $('status');
  el.textContent = '';
  if (kind) {
    const b = document.createElement('b');
    b.textContent = kind === 'ok' ? '正常' : '没连上';
    if (kind !== 'ok') b.className = 'err';
    el.append(b);
  }
  el.append(text || '');
}

// ---------- 顶部状态 ----------
// 当前选中的那家服务有没有填 key
const keyOf = (s) => (s.provider === 'claude' ? s.apiKey : s[s.provider + 'Key']) || '';
function showTop(s) {
  $('blocked').textContent = s.blockedCount || 0;
  $('keepN').textContent = (s.keepAuthors || []).length;
  const ready = !!keyOf(s);
  $('pill').textContent = !s.readOn ? '翻译关着' : ready ? '翻译开着' : '未配模型';
  $('pill').classList.toggle('off', !s.readOn || !ready);
  $('pill').title = ready ? '' : '还没填 API key，翻不出来';
}
$('ver').textContent = 'v' + chrome.runtime.getManifest().version;

// ---------- 两页切换 ----------
function showTab(name) {
  document.querySelectorAll('[role=tab]').forEach((b) => b.setAttribute('aria-selected', String(b.dataset.tab === name)));
  $('tab-main').hidden = name !== 'main';
  $('tab-model').hidden = name !== 'model';
  try { localStorage.setItem('xbtTab', name); } catch {}
}
document.querySelectorAll('[role=tab]').forEach((b) => b.addEventListener('click', () => showTab(b.dataset.tab)));

// ---------- 分段选择 ----------
function showSeg(box, v) {
  box.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.v === v)));
}
function showReplyLang(v) {
  showSeg($('replyLang'), v);
  $('replyLangHint').textContent = v === 'follow' ? '对方写中文就回中文' : '一律翻成英文再发';
}
$('replyLang').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  showReplyLang(b.dataset.v); set({ replyLang: b.dataset.v });
});

function showReadDir(v) {
  showSeg($('readDir'), v);
  $('readDirHint').textContent = v === 'zh' ? '中文保持原样' : '中英双向互换';
}
$('readDir').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  showReadDir(b.dataset.v); set({ readDir: b.dataset.v });
});

// 发送语言：自动判断 / 一律翻成英文 / 一律不翻。「回复语言」只在「自动」下有效，其余时候置灰。
const SEND_HINTS = { auto: '有中文就翻成英文', en: '一律翻成英文发出', off: '原文直接发' };
function showSendMode(v) {
  showSeg($('sendMode'), v);
  $('sendModeHint').textContent = SEND_HINTS[v] || SEND_HINTS.auto;
  const on = v === 'auto';
  $('replyLangRow').style.opacity = on ? '' : '.4';
  $('replyLang').style.pointerEvents = on ? '' : 'none';
}
$('sendMode').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  showSendMode(b.dataset.v); set({ sendMode: b.dataset.v });
});

function showProvider(p) {
  showSeg($('provider'), p);
  document.querySelectorAll('[data-p]').forEach((el) => { el.hidden = el.dataset.p !== p; });
  status('');
}
$('provider').addEventListener('click', (e) => {
  const b = e.target.closest('button'); if (!b) return;
  showProvider(b.dataset.v); set({ provider: b.dataset.v });
});

// ---------- 「不翻译」名单 ----------
function showAuthors(list) {
  const box = $('authors');
  box.querySelectorAll('.tag, .empty').forEach((n) => n.remove());
  for (const a of list) {
    const t = document.createElement('span');
    t.className = 'tag';
    t.textContent = '@' + a;
    const x = document.createElement('button');
    x.textContent = '×';
    x.title = `移出名单，恢复翻译 @${a}`;
    x.addEventListener('click', () => chrome.storage.local.get({ keepAuthors: [] }, (v) => set({ keepAuthors: v.keepAuthors.filter((h) => h !== a) })));
    t.append(x);
    box.insertBefore(t, $('addAuthor'));
  }
}
$('addAuthor').addEventListener('keydown', (e) => {
  if (e.key !== 'Enter') return;
  const a = $('addAuthor').value.trim().replace(/^@/, '').toLowerCase();
  if (!/^[a-z0-9_]{1,15}$/.test(a)) { $('addAuthor').value = ''; $('addAuthor').placeholder = '格式不对'; return; }
  chrome.storage.local.get({ keepAuthors: [] }, (v) => { if (!v.keepAuthors.includes(a)) set({ keepAuthors: [...v.keepAuthors, a] }); });
  $('addAuthor').value = '';
  $('addAuthor').placeholder = '＋ @handle 回车';
});

// ---------- 读入设置 ----------
chrome.storage.local.get({ ...DEFAULTS, sendMode: null }, (s) => {
  if (!s.sendMode) s.sendMode = s.replyOn === false ? 'off' : 'auto'; // 旧版只有「发送前中译英」开关
  for (const id of ['readOn', 'blockOn']) $(id).checked = s[id];
  showTop(s);
  showReplyLang(s.replyLang);
  showReadDir(s.readDir);
  showSendMode(s.sendMode);
  showAuthors(s.keepAuthors);
  showProvider(s.provider);
  $('readModel').value = s.readModel;
  $('replyModel').value = s.replyModel;
  $('apiKey').value = s.apiKey;
  document.querySelectorAll('[data-key]').forEach((el) => { el.value = s[el.dataset.key] || ''; });
  let tab = 'main';
  try { tab = localStorage.getItem('xbtTab') || 'main'; } catch {}
  showTab(tab);
});

for (const id of ['readOn', 'blockOn']) $(id).addEventListener('change', () => set({ [id]: $(id).checked }));
for (const id of ['readModel', 'replyModel']) $(id).addEventListener('change', () => set({ [id]: $(id).value }));
$('apiKey').addEventListener('change', () => set({ apiKey: $('apiKey').value.trim() }));
document.querySelectorAll('[data-key]').forEach((el) => el.addEventListener('change', () => set({ [el.dataset.key]: el.value.trim() })));

chrome.storage.onChanged.addListener(() => chrome.storage.local.get({ ...DEFAULTS, sendMode: null }, (s) => { if (!s.sendMode) s.sendMode = s.replyOn === false ? 'off' : 'auto'; showTop(s); showAuthors(s.keepAuthors); showSendMode(s.sendMode); }));

// ---------- 测试连接 ----------
// 自定义接口不在预先声明的域名里，要在点按钮时（用户手势）申请这个域名的访问权限
async function grantCustom() {
  if (!$('tab-model').querySelector('[data-p="custom"]:not([hidden])')) return true;
  let origin;
  try { origin = new URL(document.querySelector('[data-key="customBase"]').value.trim()).origin + '/*'; } catch { status('接口地址格式不对', 'err'); return false; }
  if (await chrome.permissions.contains({ origins: [origin] })) return true;
  // 不等用户点弹窗：很多兼容接口本身允许跨域，没授权也能连；连不上时测试结果会说明
  chrome.permissions.request({ origins: [origin] }).catch(() => {});
  return true;
}

$('test').addEventListener('click', async () => {
  // 先把还没失焦的输入存进去
  const pending = {};
  document.querySelectorAll('[data-key]').forEach((el) => { pending[el.dataset.key] = el.value.trim(); });
  pending.apiKey = $('apiKey').value.trim();
  await set(pending);
  if (!(await grantCustom())) return;
  $('test').disabled = true;
  status('测试中…');
  const r = await chrome.runtime.sendMessage({ type: 'ping' }).catch((e) => ({ error: String(e.message || e) }));
  $('test').disabled = false;
  if (r && r.ok) status(`${r.engine} · ${(r.ms / 1000).toFixed(1)} 秒 · 「${r.sample}」`, 'ok');
  else status((r && r.error) || '未知错误', 'err');
});
