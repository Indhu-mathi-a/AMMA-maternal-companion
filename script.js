/* PROFILE / SETTINGS LOGIC */
let user = JSON.parse(localStorage.getItem('amma_user')) || null;

// Default user template if needed for fallback
const defaultUser = {
  name: 'லக்ஷ்மி',
  ename: 'Lakshmi',
  week: 24,
  phone: '919876543210'
};

// Week-specific data for timeline
const wkSizes = {
  1: 'Poppy seed', 2: 'Sesame seed', 3: 'Lentil', 4: 'Poppyseed', 5: 'Apple seed',
  6: 'Sweet pea', 7: 'Blueberry', 8: 'Raspberry', 9: 'Cherry', 10: 'Strawberry',
  11: 'Lime', 12: 'Plum', 13: 'Peach', 14: 'Lemon', 15: 'Apple', 16: 'Avocado',
  17: 'Pear', 18: 'Sweet potato', 19: 'Mango', 20: 'Banana', 21: 'Carrot',
  22: 'Papaya', 23: 'Large mango', 24: 'Ear of corn', 25: 'Cauliflower',
  26: 'Scallion', 27: 'Head of lettuce', 28: 'Eggplant', 29: 'Butternut squash',
  30: 'Cabbage', 31: 'Coconut', 32: 'Jicama', 33: 'Pineapple', 34: 'Cantaloupe',
  35: 'Honeydew melon', 36: 'Head of romaine', 37: 'Swiss chard', 38: 'Leek',
  39: 'Mini watermelon', 40: 'Watermelon'
};
const wkTips = {
  1: 'ஃபோலிக் அமிலம் மாத்திரை தினமும் எடுங்கள். மது, புகை முற்றிலும் தவிர்க்கவும்.',
  2: 'நீர்ச்சத்து அதிகமாக குடிக்கவும். ஓய்வு மிக முக்கியம்.',
  3: 'குமட்டல் வந்தால் சிறிய அளவில் அடிக்கடி சாப்பிடுங்கள்.',
  4: 'இரும்பு மற்றும் ஃபோலேட் நிறைந்த உணவுகள் சாப்பிடுங்கள்.',
  5: 'கஃபைன் (coffee/tea) குறைத்துக்கொள்ளுங்கள்.',
  6: 'இஞ்சி தேநீர் குமட்டலை குறைக்கும். முயற்சி செய்யுங்கள்.',
  7: 'வெளியே செல்லும்போது யாரையாவது அழைத்துச் செல்லுங்கள்.',
  8: 'முதல் மருத்துவர் சந்திப்பை திட்டமிடுங்கள்.',
  9: 'வயிற்றுவலி அல்லது இரத்தம் தெரிந்தால் உடனே மருத்துவரை அணுகவும்.',
  10: 'கால்சியம் உணவுகள் — பால், ராகி — சேர்க்கவும்.',
  11: 'மன அழுத்தத்தை குறைக்க உறவினர்களிடம் பேசுங்கள்.',
  12: 'முதல் ultrasound scan செய்யுங்கள். கால்சியம் உணவுகள் சேர்க்கவும்.',
  13: 'முதல் trimester முடிந்தது! நல்ல ஓய்வு எடுங்கள்.',
  14: 'குழந்தையின் அசைவை கவனிக்கத் தொடங்குங்கள்.',
  15: 'இரும்பு மாத்திரை தினமும் மறக்காமல் எடுங்கள்.',
  16: 'குழந்தையின் அசைவை கவனியுங்கள். இரும்பு மாத்திரை தினமும் எடுங்கள்.',
  17: 'தினமும் குறைந்தது 30 நிமிட நடைபயிற்சி செய்யுங்கள்.',
  18: 'Anomaly scan பற்றி மருத்துவரிடம் கேளுங்கள்.',
  19: 'முருங்கை கீரை, கொள்ளு சாப்பிடுங்கள் — இரும்பு நிறைந்தது.',
  20: 'Anomaly scan செய்யுங்கள். முருங்கை கீரை தினமும் சாப்பிடுங்கள்.',
  21: 'தொப்புள் வலி வந்தால் மருத்துவரிடம் தெரிவிக்கவும்.',
  22: 'வீக்கம் குறைக்க இடது புறம் படுத்துக்கொள்ளுங்கள்.',
  23: 'குழந்தை ஒரு மணி நேரத்தில் 10 முறை அசைய வேண்டும். கவனியுங்கள்.',
  24: 'தினமும் இரும்பு மாத்திரை எடுங்கள். கால் வீக்கம் இருந்தால் மருத்துவரிடம் சொல்லுங்கள்.',
  25: 'Glucose tolerance test பற்றி மருத்துவரிடம் கேளுங்கள்.',
  26: 'தினமும் 8 கிளாஸ் தண்ணீர் குடிக்கவும். உப்பு குறைத்துக்கொள்ளுங்கள்.',
  27: 'மூன்றாம் trimester ஆரம்பமானது! மருத்துவ சோதனை தொடர்ந்து செய்யுங்கள்.',
  28: 'குழந்தையின் நகர்வை கவனியுங்கள். மூன்றாம் trimester scan தயாராக இருங்கள்.',
  29: 'இப்போது குழந்தை தலைகீழ் திரும்பலாம். கவலைப்படாதீர்கள்.',
  30: 'பிரசவ வகுப்புகளில் சேருங்கள். மருத்துவமனை தேர்வு செய்யுங்கள்.',
  31: 'கால்சியம் மாத்திரை தினமும் எடுங்கள். அதிக உழைப்பு தவிர்க்கவும்.',
  32: 'பிரசவ பை தயார் செய்யுங்கள். தினமும் நடைபயிற்சி செய்யுங்கள்.',
  33: 'குழந்தையின் ஒவ்வொரு அசைவையும் கவனியுங்கள்.',
  34: 'மருத்துவரிடம் பிரசவ திட்டம் பேசுங்கள் — Normal or C-section.',
  35: 'தாய்பால் பற்றி முன்கூட்டியே அறிந்துகொள்ளுங்கள்.',
  36: 'மருத்துவமனை தேர்வு செய்துவிடுங்கள். குழந்தை head-down ஆகிவிட்டதா என்று check செய்யுங்கள்.',
  37: 'எந்த நேரத்திலும் பிரசவ வலி வரலாம். தயாராக இருங்கள்.',
  38: 'உழைப்பு வலியின் அறிகுறிகளை அறிந்துகொள்ளுங்கள்.',
  39: 'மருத்துவமனை எண்ணை ready-ஆக வையுங்கள். ASHA worker-இடம் தெரிவிக்கவும்.',
  40: 'குழந்தை எந்த நேரத்திலும் வரலாம்! தயாராக இருங்கள். பயப்படாதீர்கள்.'
};

function getWkTip(w) {
  return wkTips[w] || wkTips[Math.max(...Object.keys(wkTips).map(Number).filter(k => k <= w))];
}

function initUser() {
  const w = user.week;
  document.getElementById('h-name').textContent = `வணக்கம், ${user.name}! 🙏`;
  document.getElementById('e-name').textContent = user.ename || user.name;
  document.getElementById('h-wk').textContent = w;
  document.getElementById('hdr-wk').textContent = `வாரம் ${w}`;
  document.getElementById('r-wk').textContent = 40 - w;

  // Timeline hero
  const wkData = wkInfo[w] || { e: '🤰', i: 'வாரம் ' + w };
  document.getElementById('tl-em').textContent = wkData.e;
  document.getElementById('tl-wk').textContent = 'Week ' + w;
  document.getElementById('tl-sz').textContent = 'Baby is the size of a ' + (wkSizes[w] || 'growing baby');
  // Timeline detail card
  document.getElementById('wkd-e').textContent = wkData.e;
  document.getElementById('wkd-t').textContent = `வாரம் ${w}`;
  document.getElementById('wkd-i').textContent = wkData.i;
  document.getElementById('wkd-tip').textContent = getWkTip(w);

  const famElem = document.getElementById('sos-fam');
  if (famElem) famElem.textContent = user.phone;

  // Update week grid highlight
  document.querySelectorAll('.wc').forEach(el => {
    el.classList.remove('past', 'now', 'future');
    const n = parseInt(el.querySelector('span:last-child').textContent);
    el.classList.add(n < w ? 'past' : n === w ? 'now' : 'future');
  });
}

function openSettings() {
  document.getElementById('si-name').value = user.name;
  document.getElementById('si-week').value = user.week;
  document.getElementById('si-phone').value = user.phone;
  document.getElementById('set-ov').classList.add('open');
}

function closeSettings() { document.getElementById('set-ov').classList.remove('open'); }

function saveSettings() {
  const newName = document.getElementById('si-name').value.trim();
  const newWeek = parseInt(document.getElementById('si-week').value);
  const newPhone = document.getElementById('si-phone').value.trim();
  if (newName) { user.name = newName; user.ename = newName; }
  if (newWeek && newWeek >= 1 && newWeek <= 40) user.week = newWeek;
  if (newPhone) user.phone = newPhone;
  localStorage.setItem('amma_user', JSON.stringify(user));
  initUser();
  closeSettings();
  toast('✅ தகவல்கள் சேமிக்கப்பட்டன!');
}

function handleLogout() {
  if (confirm('Are you sure you want to reset your profile? All data will be cleared.')) {
    localStorage.clear();
    window.location.reload();
  }
}

/* DATA */
const GEMINI_API_KEY = "AIzaSyCztWUEJUnhz-aWJYTJGqzVVRfgi0dPy4c";

// Simulated AI Responses for Demo Mode
const DEMO_AI = {
  "வாந்தி": "கர்ப்ப காலத்தில் வாந்தி (Morning Sickness) வருவது இயல்பானது அம்மா. இஞ்சி டீ குடிக்கலாம், அல்லது எலுமிச்சை பழத்தை நுகரலாம். அதிக காரமான உணவுகளை தவிர்க்கவும். 🍋",
  "உணவு": "சத்தான காய்கறிகள், கீரைகள் மற்றும் பழங்களை அதிகம் உண்ணுங்கள். இரும்புச்சத்து மற்றும் கால்சியம் நிறைந்த உணவுகள் மிக முக்கியம். 🥦🍎",
  "வலி": "லேசான இடுப்பு வலி வரலாம். ஆனால் அதிக வலி அல்லது ரத்தப்போக்கு இருந்தால் உடனே 'SOS' பட்டனை அழுத்தி உதவி கோரவும். 🏥",
  "தூக்கம்": "இடது பக்கம் சரிந்து தூங்குவது (Left Side Sleeping) குழந்தைக்கு ரத்த ஓட்டத்தை அதிகரிக்கும். வசதியான தலையணைகளை பயன்படுத்துங்கள். 😴",
  "சத்த": "குழந்தைக்கு இப்போது உங்கள் சத்தம் கேட்கும். நல்ல பாடல்களை கேளுங்கள், குழந்தையிடம் அன்பாக பேசுங்கள். 🎵",
  "default": "வணக்கம் அம்மா! உங்கள் கேள்விக்கு இப்போது என்னால் முழுமையாக பதில் சொல்ல முடியவில்லை (API Issue). ஆனால் நான் எப்போதும் உங்களுடன் இருக்கிறேன். ஏதேனும் அவசரம் என்றால் SOS பட்டனை அழுத்தவும். 🌸"
};

const remData = [
  { ic: '💊', bg: 'rgba(0,212,170,.1)', bc: 'rgba(0,212,170,.22)', t: 'இரும்பு மாத்திரை', e: 'Iron Tablet · காலை 8:00', au: 'இரும்பு மாத்திரை எடுக்கும் நேரம். சாப்பிட்ட பிறகு எடுங்கள்.' },
  { ic: '🥛', bg: 'rgba(79,163,255,.1)', bc: 'rgba(79,163,255,.22)', t: 'கால்சியம் மாத்திரை', e: 'Calcium · மாலை 2:00', au: 'கால்சியம் மாத்திரை எடுக்கும் நேரம். குழந்தையின் எலும்புகளுக்கு மிக முக்கியம்.' },
  { ic: '🏥', bg: 'rgba(167,139,250,.1)', bc: 'rgba(167,139,250,.22)', t: 'மருத்துவர் சந்திப்பு', e: 'Doctor Visit · நாளை', au: 'நாளை காலை மருத்துவரை சந்திக்க போக வேண்டும். மறக்காதீர்கள்.' },
  { ic: '🚶‍♀️', bg: 'rgba(245,166,35,.1)', bc: 'rgba(245,166,35,.22)', t: 'மாலை நடை பயிற்சி', e: 'Evening Walk · 5:00 PM', au: 'மாலை நடை பயிற்சி உடல் ஆரோக்கியத்திற்கு மிக நல்லது.' },
  { ic: '💧', bg: 'rgba(52,211,153,.1)', bc: 'rgba(52,211,153,.22)', t: 'தண்ணீர் குடிங்க', e: 'Water · Every 2 hours', au: 'தண்ணீர் குடிக்கும் நேரம். தினமும் 8 கிளாஸ் தண்ணீர் குடிக்க வேண்டும்.' },
];
const foodData = [
  { em: '🌿', t: 'முருங்கை கீரை', e: 'Drumstick Leaves', tags: ['Iron 28mg', 'Protein 6g', 'Vit C'], ty: 'iron protein' },
  { em: '🫘', t: 'கொள்ளு', e: 'Horse Gram', tags: ['Iron 7mg', 'Protein 22g', 'Fibre'], ty: 'iron protein' },
  { em: '🌾', t: 'ராகி கஞ்சி', e: 'Ragi Porridge', tags: ['Calcium 344mg', 'Iron 3.9mg'], ty: 'calcium iron' },
  { em: '🐟', t: 'சோழி மீன்', e: 'Anchovies', tags: ['Protein 17g', 'Omega-3', 'Ca 70mg'], ty: 'protein calcium' },
  { em: '🌱', t: 'அகத்தி கீரை', e: 'Agathi Leaves', tags: ['Iron 3.9mg', 'Ca 1130mg', 'Vit A'], ty: 'iron calcium' },
  { em: '🥚', t: 'முட்டை', e: 'Egg', tags: ['Protein 13g', 'Folate 47mcg', 'Vit D'], ty: 'protein' },
];
const eduData = [
  {
    em: '🤰', g: 'rgba(255,107,138,.2),rgba(255,61,107,.06)', t: 'உடல் மாற்றங்கள்', s: 'Body Changes · 4 min read', p: 66, done: false, c: 'var(--rose)',
    content: [
      'கர்ப்ப காலத்தில் உங்கள் உடல் பல மாற்றங்களுக்கு உள்ளாகும் — இது இயல்பானது.',
      'மார்வகத்தில் வலி, கால் வீக்கம், கொஞ்சம் சுவாச கஷ்டம் இவை எல்லாம் இயல்பானது.',
      'கர்ப்பகாலத்தில் உடல் எடை அதிகரிக்கும். இது குழந்தை வளர்கிறது என்பதை காட்டுகிறது.',
      'தூக்கம் அதிகமாக வரலாம் — செயல்பட விடுங்கள்.',
      'மனம் கலக்கமாக இருந்தால் உறவினரிடம் பேசுங்கள். இது இயல்பானது.'
    ]
  },
  {
    em: '🍽️', g: 'rgba(0,212,170,.2),rgba(79,163,255,.06)', t: 'சரியான உணவு', s: 'Right Foods · 5 min read', p: 0, done: false, c: 'var(--teal)',
    content: [
      'முருங்கை கீரை: இரும்புச்சத்து மற்றும் புரதம் நிறைந்தது. தினமும் சாப்பிடுங்கள்.',
      'ராகி கஞ்சி: கால்சியம் அதிகமாக உள்ளது. குழந்தையின் எலும்புகளுக்கு மிக நல்லது.',
      'கொள்ளு: புரதம் மற்றும் இரும்பு நிறைந்த உணவு. மவரெய் சேர்த்து சாப்பிடலாம்.',
      'தினமும் 8 கிளாஸ் தண்ணீர் குடிக்கவும்.',
      'எண்ணெயில் பெருக்கிய உணவுகளையும், வண்ண உணவுகளையும் தவிர்க்கவும்.'
    ]
  },
  {
    em: '🚨', g: 'rgba(255,71,87,.2),rgba(167,139,250,.06)', t: 'அபாய அறிகுறிகள்', s: 'Danger Signs · 6 min read', p: 100, done: true, c: 'var(--green)',
    content: [
      'தீவிரமான தலைவலி அல்லது கண் மங்க தோன்றினால் உடனடியாக மருத்துவரிடம் செல்லவும்.',
      'குழந்தையின் அசைவு தெரியாவிடில் (2 மணி நேரத்திற்கு மேல்) உடனடியாக SOS அழுத்தவும்.',
      'தீவிர வயிற்றுவலி, காய்ச்சல், இரத்தப்போக்கு ஆகியவை அபாயமான அறிகுறிகள்.',
      'கால் வீக்கம் மற்றும் கை வீக்கம் இருந்தால் உடனடியாக ASHA workerகிடம் தெரிவிக்கவும்.',
      'மயக்கம், தலைசுற்றல் ஆகியவை இருந்தால் பக்கத்தில் படுத்து மருத்துவரிடம் செல்லவும்.'
    ]
  },
  {
    em: '🤱', g: 'rgba(245,166,35,.2),rgba(52,211,153,.06)', t: 'பிரசவம் பற்றி', s: 'Childbirth · 5 min read', p: 25, done: false, c: 'var(--gold)',
    content: [
      'பிரசவம் என்பது இயற்கையான செயல். பயப்படாதீர்கள்.',
      'உழைப்பு வலி தொடங்கினால் மருத்துவமனையில் சேரவும்.',
      'அருகில் உள்ள PHC அல்லது கவர்ந்த மருத்துவமனையில் பிரசவிக்க தயாராக இருங்கள்.',
      'பிரசவ பை முன்னரே தயார் செய்து வையுங்கள் — தாய் மற்றும் குழந்தைக்கான உடைகள்.',
      'பிரசவத்திற்கு பிறகு தாய்பால் மட்டுமே குழந்தைக்கு கொடுங்கள் — இது மிக முக்கியம்.'
    ]
  },
];
const wkInfo = { 1: { e: '🌱', i: 'கரு உருவாகிறது. Fertilization occurs.' }, 4: { e: '🫘', i: 'இதயம் துடிக்கத் தொடங்குகிறது. Heart begins to beat.' }, 8: { e: '🍓', i: 'விரல்கள் உருவாகின்றன. Fingers forming.' }, 12: { e: '🍋', i: 'முதல் trimester முடிகிறது. End of 1st trimester.' }, 16: { e: '🥑', i: 'குழந்தை நகர்கிறது! Baby moving now!' }, 20: { e: '🍌', i: 'பாதி பயணம் முடிந்தது! Halfway there.' }, 24: { e: '🌽', i: 'நுரையீரல் வளர்கின்றன. Lungs developing. Eyes opening.' }, 28: { e: '🍆', i: 'மூன்றாம் trimester தொடங்குகிறது!' }, 32: { e: '🥥', i: 'குழந்தை திரும்புகிறது. Baby turning head-down.' }, 36: { e: '🎃', i: 'கிட்டத்தட்ட தயார்! Lungs fully mature.' }, 40: { e: '👶', i: 'குழந்தை பிறக்க தயார்! Baby ready!' } };

/* ADD REMINDER */
let selRemIco = '💊';
let customRems = JSON.parse(localStorage.getItem('amma_rems') || '[]');

function openAddRem() {
  document.getElementById('rem-name').value = '';
  document.getElementById('rem-time').value = '';
  selRemIco = '💊';
  document.querySelectorAll('.rem-ico-opt').forEach(x => x.classList.remove('selected'));
  document.querySelector('.rem-ico-opt').classList.add('selected');
  document.getElementById('add-rem-ov').classList.add('open');
}
function closeAddRem() { document.getElementById('add-rem-ov').classList.remove('open'); }

function remVoice() {
  const btn = document.getElementById('rem-mic-btn');
  const inp = document.getElementById('rem-name');
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    toast('Voice support இல்லை — type செய்யுங்கள்'); return;
  }
  navigator.mediaDevices && navigator.mediaDevices.getUserMedia({ audio: true })
    .then(() => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SR();
      rec.lang = 'ta-IN'; rec.interimResults = false;
      btn.textContent = '🔴'; btn.style.borderColor = 'var(--rose)'; btn.style.color = 'var(--rose)';
      rec.start();
      rec.onresult = e => {
        inp.value = e.results[0][0].transcript;
        toast('✅ ' + inp.value);
      };
      rec.onerror = () => { toast('Mic கிடைக்கவில்லை'); };
      rec.onend = () => { btn.textContent = '🎤'; btn.style.borderColor = ''; btn.style.color = ''; };
    })
    .catch(() => toast('Microphone Allow செய்யுங்கள்'));
}
function selIco(el, ico) {
  document.querySelectorAll('.rem-ico-opt').forEach(x => x.classList.remove('selected'));
  el.classList.add('selected'); selRemIco = ico;
}
function saveNewRem() {
  const name = document.getElementById('rem-name').value.trim();
  const time = document.getElementById('rem-time').value;
  if (!name) { toast('⚠️ நினைவூட்டல் பெயர் போடுங்கள்!'); return; }
  const rem = {
    ic: selRemIco,
    bg: 'rgba(255,107,138,0.1)',
    bc: 'rgba(255,107,138,0.25)',
    t: name,
    e: time ? 'நேரம்: ' + time : 'கஸ்டம் நினைவூட்டல்',
    au: name + ' செய்வதற்கான நேரம் இது. உங்கள் உடல் நலம் மற்றும் குழந்தையின் வளர்ச்சியில் கவனம் செலுத்துங்கள்.',
    custom: true
  };
  customRems.push(rem);
  localStorage.setItem('amma_rems', JSON.stringify(customRems));
  closeAddRem();
  renderRem();
  toast('✅ நினைவூட்டல் சேர்க்கப்பட்டது!');
}
function delRem(idx) {
  customRems.splice(idx, 1);
  localStorage.setItem('amma_rems', JSON.stringify(customRems));
  renderRem();
  toast(' நினைவூட்டல் நீக்கப்பட்டது');
}

/* RENDER */
function renderRem() {
  const all = [...remData, ...customRems];
  document.getElementById('rem-list').innerHTML = all.map((r, i) => `
    <div class="ri" id="ri${i}">
      <div class="ri-ico" style="background:${r.bg};border:1px solid ${r.bc}">${r.ic}</div>
      <div class="ri-b">
        <div class="ri-t">${r.t}</div>
        <div class="ri-e">${r.e}</div>
        <button class="ri-au" onclick="speak('${r.au}')">🔊 அட்வைஸ் (Advice)</button>
      </div>
      ${r.custom ? `<button onclick="delRem(${i - remData.length})" style="background:rgba(255,71,87,0.12);border:1px solid rgba(255,71,87,0.3);border-radius:10px;padding:5px 10px;color:var(--red);font-size:13px;cursor:pointer">🗑️</button>` : ''}
      <button class="ri-ck" id="rc${i}" onclick="togR(${i})">✓</button>
    </div>`).join('');
}
function togR(i) {
  document.getElementById('ri' + i).classList.toggle('done');
  const b = document.getElementById('rc' + i); b.classList.toggle('done');
  toast(b.classList.contains('done') ? '✅ முடிந்தது!' : '↩ மீண்டும்');
}
function renderFood(f = 'all') {
  document.getElementById('food-list').innerHTML = foodData.filter(x => f === 'all' || x.ty.includes(f)).map(x => `
    <div class="fi">
      <div class="fem">${x.em}</div>
      <div class="fb"><div class="ftn">${x.t}</div><div class="fen">${x.e}</div>
      <div class="ftags">${x.tags.map(t => `<span class="fp">${t}</span>`).join('')}</div></div>
      <button class="addb" onclick="addF('${x.ty}')">+ சேர்</button>
    </div>`).join('');
}
let ip = 45, cp = 62, pp = 38;
function addF(ty) {
  if (ty.includes('iron')) ip = Math.min(100, ip + 12);
  if (ty.includes('calcium')) cp = Math.min(100, cp + 14);
  if (ty.includes('protein')) pp = Math.min(100, pp + 10);
  document.getElementById('ib').style.width = ip + '%'; document.getElementById('ip').textContent = ip + '%';
  document.getElementById('cb').style.width = cp + '%'; document.getElementById('cp').textContent = cp + '%';
  document.getElementById('pb').style.width = pp + '%'; document.getElementById('pp').textContent = pp + '%';
  toast('✅ உணவு சேர்க்கப்பட்டது!');
}
function fFood(t, el) { document.querySelectorAll('.ftg').forEach(x => x.classList.remove('active')); el.classList.add('active'); renderFood(t); }
let playingIdx = null;

function renderEdu() {
  document.getElementById('edu-list').innerHTML = eduData.map((e, i) => `
    <div class="ei">
      <div class="eib" style="background:linear-gradient(135deg,${e.g})">${e.em}</div>
      <div class="eib2">
        <div class="eit">${e.t}</div><div class="eis">${e.s}</div>
        <div class="eip">
          <div class="eipm"><span>Progress</span><span>${e.p}%${e.done ? ' \u2713' : ''}</span></div>
          <div class="ebar"><div class="efill" style="width:${e.p}%;background:${e.c}"></div></div>
        </div>
        <div class="edu-body">
          ${(e.content || []).map(line => `<div class="edu-line">${line}</div>`).join('')}
        </div>
        <div class="ebtns">
          <button class="ebtn ${playingIdx === i ? 'playing' : ''}" onclick="playEduAudio(${i})">
            ${playingIdx === i ? '⏹ Stop' : '🔊 Audio விளக்கம் (Explain)'}
            ${playingIdx === i ? '<div class="a-wave"><div class="a-bar"></div><div class="a-bar"></div><div class="a-bar"></div></div>' : ''}
          </button>
        </div>
      </div>
    </div>`).join('');
}

async function playEduAudio(idx) {
  if (!('speechSynthesis' in window)) { toast('Audio support இல்லை'); return; }

  // "Prime the pump" - wake up audio engine for mobile
  try {
    const dummy = new Audio();
    dummy.src = "data:audio/wav;base64,UklGRigAAABXQVZFWm10IBAAAAABAAEARKwAAIhYAQACABAAZGF0YQQAAAAAAP8A/wD/";
    dummy.play().catch(() => { });
  } catch (e) { }

  if (playingIdx === idx) {
    window.speechSynthesis.cancel();
    playingIdx = null;
    renderEdu();
    toast('⏹ ஒலி நிறுத்தப்பட்டது');
    return;
  }

  window.speechSynthesis.cancel();
  playingIdx = idx;
  renderEdu();

  const e = eduData[idx];
  const sections = [e.t, ...e.content];
  let currentSection = 0;

  function speakNext() {
    if (playingIdx !== idx || currentSection >= sections.length) {
      if (currentSection >= sections.length) {
        playingIdx = null;
        renderEdu();
      }
      return;
    }

    const text = sections[currentSection];
    const u = new SpeechSynthesisUtterance(text);

    const voices = window.speechSynthesis.getVoices();
    // Priority search for Tamil
    let taVoice = voices.find(v => v.lang === 'ta-IN' || v.name.includes('Tamil') || v.name.includes('தமிழ்'));
    if (!taVoice) taVoice = voices.find(v => v.lang.startsWith('ta'));

    if (taVoice) u.voice = taVoice;
    else if (currentSection === 0) toast('⚠️ Tamil voice கிடைக்கவில்லை. Phone settings-ல் தமிழ் TTS-ஐ கிளிக் செய்யவும்.');

    u.lang = 'ta-IN'; u.rate = .85; u.pitch = 1.05;

    u.onend = () => {
      currentSection++;
      speakNext();
    };

    u.onerror = (err) => {
      console.error("Speech error:", err);
      playingIdx = null;
      renderEdu();
      if (err.error === 'not-allowed') toast('⚠️ Permission தேவை — ஒருமுறை திரையில் தொடவும்');
    };

    window.speechSynthesis.speak(u);
  }

  // Initial start
  setTimeout(() => {
    speakNext();
    e.p = 100; e.done = true;
    toast('🔊 விளக்கம் ஒலிக்கிறது...');
  }, 150);
}
function buildWkGrid(tri) {
  const r = { 1: [1, 13], 2: [14, 26], 3: [27, 40] }; const [s, e] = r[tri];
  const uw = user.week;
  document.getElementById('wg').innerHTML = Array.from({ length: e - s + 1 }, (_, k) => {
    const w = s + k, d = wkInfo[w], cl = w < uw ? 'past' : w === uw ? 'now' : 'future';
    return `<div class="wc ${cl}" onclick="showWk(${w})">${d ? `<span class="wc-e">${d.e}</span>` : ''}<span>${w}</span></div>`;
  }).join('');
}
function showWk(w) {
  const d = wkInfo[w] || { e: '🤰', i: 'வாரம் ' + w + '. Week ' + w + ' of your pregnancy.' };
  const el = document.getElementById('wkd');
  el.querySelector('.wkd-e').textContent = d.e;
  el.querySelector('.wkd-t').textContent = 'வாரம் ' + w;
  el.querySelector('.wkd-i').textContent = d.i;
  document.getElementById('wkd-tip').textContent = getWkTip(w);
  el.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

function selTri(n, el) { document.querySelectorAll('.tt').forEach(t => t.classList.remove('active')); el.classList.add('active'); buildWkGrid(n); }

/* NAV */
function goTo(p) {
  document.querySelectorAll('.page').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.nb').forEach(x => x.classList.remove('active'));
  document.getElementById('page-' + p).classList.add('active');
  const nb = document.getElementById('nb-' + p); if (nb) nb.classList.add('active');
  if (p === 'chat' && document.getElementById('cmsg').children.length === 0) initChat();
}

/* UTILS */
function toast(m, d = 2800) { const t = document.getElementById('toast'); t.textContent = m; t.classList.add('show'); setTimeout(() => t.classList.remove('show'), d); }

function speak(tx) {
  if (!('speechSynthesis' in window)) { toast('⚠️ Audio support இல்லை'); return; }

  // Visual advice as fallback (7 seconds display)
  toast('🔊 ' + tx, 7000);

  // Stop previous and force engine to resume (fixes stuck engine)
  window.speechSynthesis.cancel();
  if (window.speechSynthesis.paused) window.speechSynthesis.resume();

  // Fresh voice request
  let vs = window.speechSynthesis.getVoices();

  const u = new SpeechSynthesisUtterance(tx);
  // Robust search
  const ta = vs.find(v => v.lang.includes('ta') || v.name.includes('Tamil') || v.lang === 'ta-IN');
  if (ta) u.voice = ta;

  u.lang = 'ta-IN'; u.rate = 0.8; u.pitch = 1.0; u.volume = 1.0;

  // Diagnostic for user if system is still loading voices
  if (vs.length === 0) {
    console.warn("SpeechSynthesis: No voices yet.");
    // Try to trigger voices on many browsers
    window.speechSynthesis.getVoices();
  }

  window.speechSynthesis.speak(u);

  u.onerror = (e) => {
    console.error("Speech Synthesis Error:", e);
    if (e.error === 'not-allowed') toast('⚠️ ஆடியோவை அனுமதிக்க கிளிக் செய்யவும்');
    else if (e.error === 'voice-unavailable') toast('⚠️ தமிழ் வாய்ஸ் என்ஜின் கிடைக்கவில்லை');
  };
}

// Warm up voices
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  if (speechSynthesis.onvoiceschanged !== undefined) {
    speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }
}

/* VOICE HOME */
let von = false;
function startVoice() {
  const btn = document.getElementById('vbtn'), bub = document.getElementById('vbub');
  if (von) return;
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    bub.style.display = 'block';
    bub.innerHTML = '⚠️ உங்கள் browser-ல் voice support இல்லை. Type செய்யுங்கள்.';
    return;
  }
  // First request mic permission
  navigator.mediaDevices && navigator.mediaDevices.getUserMedia({ audio: true })
    .then(() => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SR();
      rec.lang = 'ta-IN'; rec.interimResults = false;
      von = true; btn.classList.add('on'); btn.textContent = '🔴';
      bub.style.display = 'block'; bub.innerHTML = '🎤 கேட்கிறேன்...';
      rec.start();
      rec.onresult = e => {
        const tx = e.results[0][0].transcript;
        bub.innerHTML = '🎤 ' + tx;
      };
      rec.onerror = err => {
        bub.innerHTML = '⚠️ Mic கிடைக்கவில்லை: ' + err.error;
        von = false; btn.classList.remove('on'); btn.textContent = '🎤';
      };
      rec.onend = () => { von = false; btn.classList.remove('on'); btn.textContent = '🎤'; };
    })
    .catch(() => {
      bub.style.display = 'block';
      bub.innerHTML = '⚠️ Microphone அனுமதி வேண்டும். Browser-ல் Mic Allow செய்யுங்கள்.';
    });
}

/* ═══ LIVE LOCATION ═══ */
let liveCoords = null;
let watchId = null;
let locHistory = [];

let currentAddr = "";

async function getAddress(lat, lng) {
  try {
    const res = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=18&addressdetails=1`, {
      headers: {
        'Accept-Language': 'ta',
        'User-Agent': 'AmmA-Maternal-Health-PWA'
      }
    });
    const data = await res.json();
    if (data && data.display_name) {
      currentAddr = data.display_name;
      const el = document.getElementById('loc-address');
      if (el) {
        el.style.display = 'block';
        document.getElementById('addr-txt').textContent = currentAddr;
      }
      return currentAddr;
    }
  } catch (e) { console.error("Geocoding error:", e); }
  return "";
}

function startTracking() {
  const btn = document.getElementById('track-btn');
  if (!navigator.geolocation) {
    toast('⚠️ இந்த browser GPS ஆதரிக்கவில்லை'); return;
  }
  if (watchId !== null) {
    stopTracking(); return;
  }
  btn.textContent = '⏹ Stop';
  btn.style.background = 'rgba(255,71,87,.2)';
  btn.style.color = 'var(--red)';
  btn.style.border = '1px solid var(--red)';

  const dot = document.getElementById('loc-dot');
  const stxt = document.getElementById('loc-status-txt');
  dot.classList.remove('off'); dot.classList.add('active');
  stxt.classList.remove('off'); stxt.textContent = 'GPS கண்டுபிடிக்கிறது...';

  watchId = navigator.geolocation.watchPosition(
    pos => {
      const lat = pos.coords.latitude, lng = pos.coords.longitude;
      liveCoords = { lat, lng, acc: pos.coords.accuracy };
      const ts = new Date().toLocaleTimeString('ta-IN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      document.getElementById('loc-coords').innerHTML =
        `📌 Latitude: <b>${lat.toFixed(6)}</b><br>` +
        `📌 Longitude: <b>${lng.toFixed(6)}</b><br>` +
        `🎯 Accuracy: <b>±${Math.round(pos.coords.accuracy)}m</b><br>` +
        `🕐 Updated: <b>${ts}</b>`;
      stxt.textContent = '📡 நேரடி GPS இயங்குகிறது';
      updateMap(lat, lng);

      // Only fetch address if moved significantly or first time
      if (!currentAddr) getAddress(lat, lng);
    },
    err => {
      toast('📍 இருப்பிடம் கிடைக்கவில்லை: ' + err.message);
      stopTracking();
    },
    { enableHighAccuracy: true, timeout: 15000, maximumAge: 3000 }
  );
}

function stopTracking() {
  if (watchId !== null) { navigator.geolocation.clearWatch(watchId); watchId = null; }
  const btn = document.getElementById('track-btn');
  btn.textContent = '📍 Track செய்';
  btn.style = '';
  document.getElementById('loc-dot').classList.remove('active');
  document.getElementById('loc-dot').classList.add('off');
  document.getElementById('loc-status-txt').classList.add('off');
  document.getElementById('loc-status-txt').textContent = 'GPS நிறுத்தப்பட்டது';
}

function updateMap(lat, lng) {
  const frame = document.getElementById('map-frame');
  frame.innerHTML = `<iframe
        src="https://www.openstreetmap.org/export/embed.html?bbox=${lng - .008},${lat - .008},${lng + .008},${lat + .008}&layer=mapnik&marker=${lat},${lng}"
        allowfullscreen loading="lazy"></iframe>`;
}

function shareLocation() {
  if (!liveCoords) { toast('⚠️ முதல் Track பண்ணுங்கள்!'); return; }
  const { lat, lng } = liveCoords;
  const mapsLink = `https://maps.google.com/?q=${lat},${lng}`;
  const msg = `📍 என் நேரடி இருப்பிடம்:\n${mapsLink}\n\nAmmA App மூலம் அனுப்பப்பட்டது 🌸`;
  window.open('https://wa.me/' + user.phone + '?text=' + encodeURIComponent(msg), '_blank');
  addLocHistory('📤', 'WhatsApp Location Shared', lat.toFixed(5) + ', ' + lng.toFixed(5));
  toast('✅ இருப்பிடம் பகிரப்பட்டது!');
}

function locSOS() {
  openSOS();
}

function addLocHistory(ico, title, sub) {
  const now = new Date().toLocaleTimeString('ta-IN', { hour: '2-digit', minute: '2-digit' });
  locHistory.unshift({ ico, title, sub, time: now });
  const hist = document.getElementById('loc-hist');
  hist.innerHTML = locHistory.map(h => `
        <div class="loc-hist-item">
          <div class="loc-hist-ico">${h.ico}</div>
          <div class="loc-hist-b">
            <div class="loc-hist-t">${h.title}</div>
            <div class="loc-hist-s">${h.sub} · ${h.time}</div>
          </div>
        </div>`).join('');
}

/* ═══ SOS — Enhanced with countdown + live GPS ═══ */
let sosTimer = null;
let sosCount = 5;

function openSOS() {
  // reset panels
  document.getElementById('sos-countdown-panel').style.display = 'flex';
  document.getElementById('sos-sent-panel').style.display = 'none';
  document.getElementById('sos-ov').classList.add('open');

  document.getElementById('sos-name-disp').textContent = user.name || 'அம்மா';
  document.getElementById('sos-week-disp').textContent = (user.week || 24) + ' வாரம்';
  document.getElementById('sos-fam').textContent = user.phone || 'Family Contact';

  sosCount = 5;
  document.getElementById('sos-cd-num').textContent = sosCount;
  document.getElementById('sos-ring').classList.add('active');

  // Try to get live location for SOS
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      async pos => {
        liveCoords = { lat: pos.coords.latitude, lng: pos.coords.longitude, acc: pos.coords.accuracy };
        const mapsLink = `https://maps.google.com/?q=${liveCoords.lat},${liveCoords.lng}`;
        document.getElementById('sos-loc-disp').innerHTML = `<a href="${mapsLink}" target="_blank" style="color:var(--blue)">${liveCoords.lat.toFixed(5)}, ${liveCoords.lng.toFixed(5)}</a>`;
        document.getElementById('sos-phase-txt').textContent = '📍 இருப்பிடம் கிடைத்தது! SOS தயார்...';
        // Try to get address for SOS
        const addr = await getAddress(liveCoords.lat, liveCoords.lng);
        if (addr) {
          document.getElementById('sos-loc-disp').innerHTML += `<br><small style="color:var(--muted2);font-size:10px;display:block;margin-top:4px">${addr}</small>`;
        }
      },
      () => {
        document.getElementById('sos-loc-disp').textContent = 'GPS கிடைக்கவில்லை';
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  speak('அவசர உதவி அனுப்பப்படுகிறது. பயப்படாதீர்கள்.');

  sosTimer = setInterval(() => {
    sosCount--;
    document.getElementById('sos-cd-num').textContent = sosCount;
    if (sosCount <= 0) { clearInterval(sosTimer); fireSOS(); }
  }, 1000);
}

function cancelSOS() {
  clearInterval(sosTimer);
  document.getElementById('sos-ov').classList.remove('open');
  toast('SOS ரத்து செய்யப்பட்டது');
}

function fireSOS() {
  clearInterval(sosTimer);
  const name = user.name || 'அம்மா';
  const week = user.week || 24;
  let mapsLink = '';
  let coordTxt = 'GPS இல்லை';

  if (liveCoords) {
    mapsLink = `https://maps.google.com/?q=${liveCoords.lat},${liveCoords.lng}`;
    coordTxt = `${liveCoords.lat.toFixed(5)}, ${liveCoords.lng.toFixed(5)}`;
  }

  const msg =
    '🚨 URGENT SOS — EMERGENCY HELP NEEDED! 🚨\n\n' +
    '👤 பெயர்: ' + name + '\n' +
    '🤰 கர்ப்ப வாரம்: ' + week + '\n\n' +
    name + ' அம்மாவுக்கு உடல் நலம் சரி இல்லை. உடனடியாக உதவி தேவை!\n\n' +
    (currentAddr ? '🏠 முகவரி:\n' + currentAddr + '\n\n' : '') +
    (liveCoords ? '📍 நேரடி இருப்பிடம்:\n' + mapsLink + '\n\n' : '') +
    '🌸 AmmA Maternal Health App மூலம் அனுப்பப்பட்டது.\n' +
    'தயவுசெய்து உடனே அழைக்கவும் அல்லது அருகில் மருத்துவமனைக்கு அழைத்துச் செல்லவும்.';

  window.open('https://wa.me/' + user.phone + '?text=' + encodeURIComponent(msg), '_blank');

  // Show sent panel
  document.getElementById('sos-countdown-panel').style.display = 'none';
  const sent = document.getElementById('sos-sent-panel');
  sent.style.display = 'flex';
  sent.style.flexDirection = 'column';
  sent.style.alignItems = 'center';
  document.getElementById('sos-coord-sent').textContent = coordTxt;

  if (liveCoords) {
    const mini = document.getElementById('sos-map-mini');
    mini.style.display = 'block';
    document.getElementById('sos-map-iframe').src =
      `https://www.openstreetmap.org/export/embed.html?bbox=${liveCoords.lng - .005},${liveCoords.lat - .005},${liveCoords.lng + .005},${liveCoords.lat + .005}&layer=mapnik&marker=${liveCoords.lat},${liveCoords.lng}`;
    addLocHistory('🚨', 'SOS அனுப்பப்பட்டது', coordTxt);
    if (document.getElementById('loc-hist')) {
      const h = document.getElementById('loc-hist');
      const first = locHistory.map(h => `<div class="loc-hist-item"><div class="loc-hist-ico">${h.ico}</div><div class="loc-hist-b"><div class="loc-hist-t">${h.title}</div><div class="loc-hist-s">${h.sub} · ${h.time}</div></div></div>`).join('');
      h.innerHTML = first;
    }
  }
}

function closeSOS() {
  clearInterval(sosTimer);
  document.getElementById('sos-ov').classList.remove('open');
}

/* (QUIZ FUNCTIONS REMOVED) */

/* ═══ AI CHATBOT ═══ */
const SYS = `You are AmmA, a warm and caring maternal health AI assistant for rural Tamil women in Tamil Nadu, India.

CRITICAL RULES:
1. ALWAYS respond ONLY in Tamil (தமிழ்) — never switch to English
2. Use simple, everyday Tamil words — not complex medical or formal Tamil
3. Be warm and caring, like a knowledgeable elder sister or village health worker
4. For serious symptoms (heavy bleeding, severe pain, no fetal movement, blurred vision, severe headache) — always advise to see a doctor immediately
5. Keep responses SHORT — 3-5 sentences max, easy to understand
6. The user is 24 weeks pregnant (second trimester)
7. Encourage common local Tamil foods and practices
8. Never give complex medical diagnoses — be helpful but safe`;

let hist = [];
function initChat() {
  addBot('வணக்கம்! நான் AmmA, உங்கள் கர்ப்ப கால AI உதவியாளர். உங்கள் எந்த சந்தேகத்தையும் தமிழில் கேளுங்கள் — நான் உதவுகிறேன்! 🌸');
}
function ts() { return new Date().toLocaleTimeString('ta-IN', { hour: '2-digit', minute: '2-digit' }); }
function addBot(tx) {
  const m = document.getElementById('cmsg');
  if (!m) return;
  m.innerHTML += `
    <div class="msg bot">
      <div class="mav">🌸</div>
      <div class="mb-wrap">
        <div class="mb">${tx}</div>
        <div class="mt">${ts()}</div>
      </div>
    </div>`;
  m.scrollTop = m.scrollHeight;
}
function addUser(tx) {
  const m = document.getElementById('cmsg');
  if (!m) return;
  m.innerHTML += `
    <div class="msg user">
      <div class="mav">👤</div>
      <div class="mb-wrap">
        <div class="mb">${tx}</div>
        <div class="mt">${ts()}</div>
      </div>
    </div>`;
  m.scrollTop = m.scrollHeight;
}
function showTyping() {
  const m = document.getElementById('cmsg');
  if (!m) return;
  m.innerHTML += `
    <div class="msg bot" id="typ">
      <div class="mav">🌸</div>
      <div class="mb-wrap">
        <div class="mb" style="padding:10px 18px">
          <span class="tdot"></span><span class="tdot"></span><span class="tdot"></span>
        </div>
      </div>
    </div>`;
  m.scrollTop = m.scrollHeight;
}
function rmTyping() { const t = document.getElementById('typ'); if (t) t.remove(); }

async function sendChat() {
  const inp = document.getElementById('cinp'), tx = inp.value.trim();
  if (!tx) return;
  inp.value = ''; inp.style.height = 'auto';
  document.getElementById('chips-scroll').style.display = 'none';
  addUser(tx);
  // Add to history
  hist.push({ role: 'user', parts: [{ text: tx }] });
  showTyping();

  try {
    // v1beta is often more compatible with flash models and new keys
    const res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        contents: hist,
        systemInstruction: { parts: [{ text: SYS }] },
        generationConfig: { maxOutputTokens: 800, temperature: 0.7 }
      })
    });

    let data = await res.json();

    // Final fallback to gemini-pro if flash is still problematic
    if (!res.ok && data.error?.message?.includes('not found')) {
      const fbRes = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: hist,
          generationConfig: { maxOutputTokens: 800, temperature: 0.7 }
        })
      });
      data = await fbRes.json();
    }

    if (!data.candidates) throw new Error(data.error?.message || 'No candidates');

    rmTyping();

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (reply) {
      hist.push({ role: 'model', parts: [{ text: reply }] });
      addBot(reply);
      speak(reply);
    } else {
      console.warn('No reply in Gemini response:', data);
      addBot('மன்னிக்கவும், பதில் கிடைக்கவில்லை. உங்கள் கேள்வியை மாற்றி கேளுங்கள்.');
    }
  } catch (e) {
    console.error('Fetch error:', e);
    // DEMO MODE AUTO-FALLBACK
    setTimeout(() => {
      rmTyping();
      const lowTxt = tx.toLowerCase();
      let dRes = DEMO_AI["default"];

      for (let key in DEMO_AI) {
        if (lowTxt.includes(key)) { dRes = DEMO_AI[key]; break; }
      }

      addBot(`✨ AmmA AI:\n${dRes}`);

    }, 800);
  }
}
function chipSend(el) { document.getElementById('cinp').value = el.textContent; sendChat(); }
function chatKey(e) { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendChat(); } }

let vcOn = false;
function voiceChat() {
  const btn = document.getElementById('vcbtn'), inp = document.getElementById('cinp');
  if (vcOn) return;
  if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
    toast('உங்கள் browser voice-ஐ support செய்வதில்லை');
    return;
  }
  navigator.mediaDevices && navigator.mediaDevices.getUserMedia({ audio: true })
    .then(() => {
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      const rec = new SR();
      rec.lang = 'ta-IN'; rec.interimResults = false;
      vcOn = true; btn.classList.add('on');
      btn.textContent = '🔴';
      rec.start();
      rec.onresult = e => {
        inp.value = e.results[0][0].transcript;
        btn.textContent = '🎤';
        sendChat();
      };
      rec.onerror = err => {
        toast('Mic பிழை: ' + err.error);
        vcOn = false; btn.classList.remove('on'); btn.textContent = '🎤';
      };
      rec.onend = () => { vcOn = false; btn.classList.remove('on'); btn.textContent = '🎤'; };
    })
    .catch(() => {
      toast('Microphone அனுமதி வேண்டும் — Browser-ல் Allow செய்யுங்கள்');
    });
}

/* LOGIN LOGIC */
function handleLogin() {
  const name = document.getElementById('login-name').value.trim();
  const week = parseInt(document.getElementById('login-week').value);
  const phone = document.getElementById('login-phone').value.trim();

  if (!name) { toast('⚠️ பெயர் அவசியம்! Name is required'); return; }
  if (!week || week < 1 || week > 40) { toast('⚠️ சரியான வாரத்தை தேர்வு செய்யுங்கள் (1-40)'); return; }
  if (phone.length < 10) { toast('⚠️ SOS எண் சரியாக இல்லை!'); return; }

  user = {
    name: name,
    ename: name,
    week: week,
    phone: phone
  };

  localStorage.setItem('amma_user', JSON.stringify(user));

  // Transition out of login
  const lp = document.getElementById('login-page');
  lp.style.opacity = '0';
  lp.style.transition = 'opacity 0.6s ease';

  setTimeout(() => {
    lp.style.display = 'none';
    document.getElementById('app').style.display = 'block';
    initUser();
    renderRem(); renderFood(); renderEdu();
    buildWkGrid(Math.max(1, Math.min(3, Math.ceil(user.week / 13))));
    toast('✅ பதிவு வெற்றிகரமாக முடிந்தது!');
  }, 600);
}

/* INIT */
setTimeout(() => {
  const s = document.getElementById('splash');
  if (s) {
    s.style.opacity = '0'; s.style.transform = 'scale(1.03)';
  }

  setTimeout(() => {
    if (s) s.style.display = 'none';
    if (!user) {
      // Show login page
      const lp = document.getElementById('login-page');
      if (lp) {
        lp.style.display = 'flex';
        lp.style.opacity = '1';
      }
    } else {
      // Show main app
      const app = document.getElementById('app');
      if (app) app.style.display = 'block';
      initUser();
      renderRem(); renderFood(); renderEdu();
      buildWkGrid(Math.max(1, Math.min(3, Math.ceil(user.week / 13))));
    }
  }, 700);
}, 2700);
