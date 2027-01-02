/* Window Seat portfolio template. Copyright (c) 2026 Daniel Obeng, danielobeng.dev. MIT licence. */
/* A helper for you, not for visitors. It reads content.js and lists anything that looks wrong.
   It works by itself when you open the site on your own computer, and does nothing on a live site.
   With Node installed you can also run it in a terminal: node check.js */
(async () => {
  /* Everything content.js can hold. A word with ! has to be filled in. */
  const any = 'words', need = 'words!', list = shape => ({ list: shape }), one = (...these) => ({ one: these }), group = shape => ({ group: shape });
  const links = list({ name: need, url: 'address!' });
  const time = one('dawn', 'morning', 'afternoon', 'evening', 'night');
  const KNOWS = {
    name: need, intro: any, start: any, credit: 'yes',
    stops: list({ name: need, time, colour: 'colour', text: any, photos: list({ file: 'file!', title: any, alt: any, note: any, credit: any, focus: any, time }) }),
    about: group({ title: any, text: any, facts: 'facts', email: 'email', links }),
  };

  const node = typeof window === 'undefined', fs = node && require('fs'), notes = [], files = new Map(), say = t => notes.includes(t) || notes.push(t);
  let me, head;
  if (node) {
    const w = {}; process.chdir(__dirname); head = fs.readFileSync('index.html', 'utf8');
    try { require('vm').runInNewContext(fs.readFileSync('content.js', 'utf8'), { window: w }, { filename: 'content.js' }); } catch (e) { const line = /content\.js:(\d+)/.exec(e.stack || ''); console.error(`content.js has a mistake in it, on or just above line ${line ? line[1] : '?'}: ${e.message}\nIt's nearly always a missing comma or quote.`); process.exit(1); }
    me = w.PORTFOLIO; if (!me) { console.error('content.js has to start with window.PORTFOLIO = {'); process.exit(1); }
  } else {
    if (location.protocol !== 'file:' && !/^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname)) return;
    me = window.PORTFOLIO; head = document.head.innerHTML; if (!me) return;
  }

  /* The nearest word we know, for typing slips */
  const far = (a, b) => { let row = [...Array(b.length + 1).keys()]; for (let i = 1; i <= a.length; i++) { const next = [i]; for (let j = 1; j <= b.length; j++) next[j] = Math.min(next[j - 1] + 1, row[j] + 1, row[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); row = next; } return row[b.length]; };
  const near = (word, known) => { const [d, w] = known.map(k => [far(String(word).toLowerCase(), k.toLowerCase()), k]).sort((a, b) => a[0] - b[0])[0]; return d <= 2 ? w : ''; };
  const many = v => Array.isArray(v) ? v : v === undefined || v === null || v === '' ? [] : [v], empty = v => v === undefined || v === null || v === '' || (Array.isArray(v) && !v.length);
  const checks = {
    words: (v, at) => { if (!many(v).every(t => typeof t === 'string' || typeof t === 'number')) say(`${at} should be words inside quotes.`); },
    colour: (v, at) => { if (!/^#[0-9a-f]{6}$/i.test(v)) say(`${at}: "${v}" isn't a colour the template can use. Write it like "#A8432A".`); },
    file: (v, at) => { if (typeof v !== 'string') say(`${at} should be the name of a file, inside quotes.`); else if (!/^(https?:|data:)/.test(v) && !files.has(v)) files.set(v, at); },
    time: (v, at) => { if (!/^([01]?\d|2[0-3]):[0-5]\d$/.test(v)) say(`${at}: "${v}" isn't a time. Write it like "18:35".`); },
    email: (v, at) => { if (!/^\S+@\S+\.\S+$/.test(v)) say(`${at}: "${v}" isn't an email address.`); },
    address: (v, at) => { if (!/^(https?:\/\/|mailto:|tel:|#|\/|\.)/.test(v) && !/^[\w-]+(\/[\w.-]+)*\.\w+$/.test(v)) say(`${at}: "${v}" should be a full address, starting with https://`); else if (/^www\./.test(v)) say(`${at}: put https:// in front of "${v}".`); },
    yes: (v, at) => { if (typeof v !== 'boolean') say(`${at} should be true or false, with no quotes.`); },
    number: (v, at) => { if (typeof v !== 'number') say(`${at} should be a number, with no quotes.`); },
    numbers: (v, at) => { if (!Array.isArray(v) || !v.every(n => typeof n === 'number')) say(`${at} should be numbers, like [3, 4, 1].`); },
    facts: (v, at) => { if (typeof v !== 'object' || Array.isArray(v)) say(`${at} should look like { Year: '2026', Based: 'Accra' }.`); },
  };
  function look(value, rule, at) {
    if (Array.isArray(rule)) { const fits = rule.find(r => typeof r === 'string' ? typeof value !== 'object' : typeof value === 'object'); return look(value, fits || rule[0], at); }
    if (typeof rule === 'string') return checks[rule.replace('!', '')](value, at);
    if (rule.one) { if (!rule.one.includes(value)) { const n = near(value, rule.one); say(`${at}: "${value}" isn't one it knows. ${n ? `Did you mean "${n}"?` : `Use ${rule.one.map(o => `"${o}"`).join(', ')}.`}`); } return; }
    if (rule.group) return shape(value, rule.group, at);
    const items = many(value), seen = new Set(), base = at.replace(/^In /, '');
    items.forEach((it, i) => {
      if (typeof rule.list === 'string') return look(it, rule.list, `${base}, number ${i + 1}`);
      const called = it && (it.title || it.name || it.ask), where = `${base}, ${called ? `“${called}”` : `number ${i + 1}`}`;
      if (typeof it === 'string' && rule.list.file) return look(it, 'file', where);
      shape(it, rule.list, where);
      if (it?.id) { if (/\s/.test(it.id)) say(`${where}: id "${it.id}" can't have spaces in it.`); if (seen.has(it.id)) say(`${where}: the id "${it.id}" is used twice. Each one needs its own.`); seen.add(it.id); }
    });
  }
  function shape(o, rules, at) {
    if (!o || typeof o !== 'object' || Array.isArray(o)) return say(`${at} should be inside { }.`);
    const names = Object.keys(rules), put = k => at ? `${at}, ${k}` : k;
    for (const [k, v] of Object.entries(o)) { if (!names.includes(k)) { const n = near(k, names); say(`${at || 'At the top'}: "${k}" isn't a word this template knows${n ? `. Did you mean "${n}"?` : ', so it does nothing.'}`); } else if (!empty(v)) look(v, rules[k], put(k)); }
    for (const k of names) if (typeof rules[k] === 'string' && rules[k].endsWith('!') && empty(o[k])) say(`${at || 'At the top'}: ${k} is missing.`);
    if (o.file && /\.(jpe?g|png|webp|gif|avif)$/i.test(o.file) && 'alt' in rules && empty(o.alt)) say(`${at}: alt is missing. Say what the picture shows, for people who can't see it.`);
  }
  shape(me, KNOWS, '');

  /* Once the name is yours, look for anything left over from the example */
  const mine = String(me.name || '').replace(/\|/g, ' ').trim(), theirs = 'Noor Halvorsen';
  if (mine && mine !== theirs) {
    const all = JSON.stringify(me), plain = head.replace(/<!--[\s\S]*?-->/g, '').replace(/&amp;/g, '&');
    if (plain.includes(theirs)) say(`index.html still says ${theirs} in the lines at the top. Search engines and shared links read those.`);
    if (/og:image"[^>]*blvckmen\.github\.io/i.test(plain)) say('index.html still has the example’s picture for shared links. Put your own address in that line, and your own picture in images/preview.jpg.');
    if (/@example\.com/.test(all)) say('There’s still an @example.com email address.'); if (/\/\/example\.com/.test(all)) say('There’s still a link to example.com.');
    if (theirs.split(' ').some(w => w.length > 3 && all.includes(w))) say(`Some of the words still mention ${theirs}.`);
  }

  /* Pictures and films. Capital letters count, because they do on a live site */
  const lost = (f, at) => say(`${at}: can't find ${f}. Check the spelling, and capital letters too.`);
  if (node) for (const [f, at] of files) { let here = '.', ok = true; for (const bit of decodeURI(f.split(/[?#]/)[0]).split('/').filter(b => b && b !== '.')) { ok = ok && fs.existsSync(here) && fs.statSync(here).isDirectory() && (bit === '..' || fs.readdirSync(here).includes(bit)); here += '/' + bit; } if (!ok) lost(f, at); }
  else await Promise.all([...files].filter(([f]) => !/\.html?$/i.test(f)).map(([f, at]) => new Promise(done => { const film = /\.(mp4|webm|mov|m4v)$/i.test(f), e = film ? document.createElement('video') : new Image(); e.onerror = () => { lost(f, at); done(); }; e[film ? 'onloadedmetadata' : 'onload'] = done; if (film) e.preload = 'metadata'; e.src = f; setTimeout(done, 8000); })));

  if (!notes.length) return console.info('content.js looks good.');
  const heading = `${notes.length} ${notes.length === 1 ? 'thing' : 'things'} to check`;
  if (node) { console.log(`${heading}:\n- ${notes.join('\n- ')}`); process.exitCode = 1; return; }
  console.warn(`${heading}:\n- ${notes.join('\n- ')}`);
  const box = document.createElement('details'), top = document.createElement('summary'), ul = document.createElement('ul'), end = document.createElement('p'); top.textContent = heading; end.textContent = 'Only you see this, while you’re working on your own computer.'; for (const t of notes) ul.append(Object.assign(document.createElement('li'), { textContent: t }));
  box.id = 'check'; box.style.cssText = 'position:fixed;z-index:98;left:16px;top:76px;width:min(27rem,calc(100vw - 32px));max-height:60vh;overflow:auto;background:#FFF3CF;color:#2A211B;border-radius:4px;box-shadow:0 8px 28px #0004;font-size:16px;line-height:1.45;letter-spacing:0;text-align:left;text-shadow:none'; top.style.cssText = 'padding:12px 16px;font-weight:700;cursor:pointer'; ul.style.cssText = 'margin:0;padding:0 16px 0 34px;list-style:disc'; for (const li of ul.children) li.style.cssText = 'margin-bottom:8px;overflow-wrap:anywhere'; end.style.cssText = 'margin:0;padding:4px 16px 14px'; box.append(top, ul, end); document.body.append(box);
})();
