// Flashcard engine: simple Leitner boxes, state in localStorage.
// Box 0 = new/missed (due now). Higher box = longer wait.
const DAY = 86400000;
const WAIT = [0.0007, 1, 3, 7, 21].map(d => d * DAY); // wait per box (a miss returns in ~1 min)

const $ = id => document.getElementById(id);
const deckSel = $('deck');
Object.entries(DECKS).forEach(([id, d]) => deckSel.add(new Option(`${d.title} (step ${d.step})`, id)));

const stateKey = id => 'hub-cards-' + id;
const load = id => JSON.parse(localStorage.getItem(stateKey(id)) || '{}');
let cur = null; // { id, idx }

function due(id) {
  const st = load(id), now = Date.now();
  return DECKS[id].cards.map((c, i) => i).filter(i => {
    const s = st[i]; return !s || now >= s.next;
  });
}

function next() {
  const id = deckSel.value, list = due(id);
  const total = DECKS[id].cards.length;
  $('stats').textContent = `${list.length} due of ${total}`;
  $('empty').hidden = list.length > 0;
  $('card').hidden = list.length === 0;
  if (!list.length) return;
  cur = { id, idx: list[Math.floor(Math.random() * list.length)] };
  const c = DECKS[id].cards[cur.idx];
  $('q').textContent = c.q;
  $('a').textContent = c.a;
  $('hint').textContent = c.hint;
  $('attempt').value = '';
  $('hint').hidden = $('answer').hidden = true;
}

function grade(ok) {
  const st = load(cur.id), box = ok ? Math.min((st[cur.idx]?.box || 0) + 1, WAIT.length - 1) : 0;
  st[cur.idx] = { box, next: Date.now() + WAIT[box] };
  localStorage.setItem(stateKey(cur.id), JSON.stringify(st));
  next();
}

$('hintBtn').onclick = () => { $('hint').hidden = false; };
$('showBtn').onclick = () => { $('answer').hidden = false; };
$('gotBtn').onclick = () => grade(true);
$('missBtn').onclick = () => grade(false);
deckSel.onchange = next;
next();
