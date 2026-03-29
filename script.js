/* PROFILE / SETTINGS LOGIC */
let user = JSON.parse(localStorage.getItem('amma_user')) || null;

// Default user template if needed for fallback
const defaultUser = {
  name: 'லக்ஷ்மி',
  ename: 'Lakshmi',
  week: 24,
  phone: '919876543210',
  age: 26,
  weight: 62.5,
  height: 158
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
  document.getElementById('si-age').value = user.age || "";
  document.getElementById('si-weight').value = user.weight || "";
  document.getElementById('si-height').value = user.height || "";
  document.getElementById('si-phone').value = user.phone;

  document.getElementById('set-ov').classList.add('open');
}

function closeSettings() { document.getElementById('set-ov').classList.remove('open'); }

function updateApp() {
  if (!user) return;
  initUser();
  renderRem();
  renderFood();
  renderEdu();
  renderSchemes();
  renderPersonalizedDiet();
  // Sync the week grid with current trimester
  const trimester = Math.max(1, Math.min(3, Math.ceil(user.week / 13)));

  // Highlight correct tab
  document.querySelectorAll('.tt').forEach((tab, idx) => {
    if (idx + 1 === trimester) tab.classList.add('active');
    else tab.classList.remove('active');
  });

  buildWkGrid(trimester);

  // Update timeline if it's currently rendered
  const m = document.getElementById('milestone-container');
  if (m && m.innerHTML !== "") {
    renderJourney();
  }
}

function saveSettings() {
  const newName = document.getElementById('si-name').value.trim();
  const newWeek = parseInt(document.getElementById('si-week').value);
  const newPhone = document.getElementById('si-phone').value.trim();
  const newAge = parseInt(document.getElementById('si-age').value);
  const newWeight = parseFloat(document.getElementById('si-weight').value);
  const newHeight = parseInt(document.getElementById('si-height').value);


  if (newName) {
    user.name = newName;
    // Only update ename if it doesn't already exist or we want to overwrite
    user.ename = newName;
  }
  if (newWeek && newWeek >= 1 && newWeek <= 40) user.week = newWeek;
  if (newPhone) user.phone = newPhone;
  if (!isNaN(newAge)) user.age = newAge;
  if (!isNaN(newWeight)) user.weight = newWeight;
  if (!isNaN(newHeight)) user.height = newHeight;



  localStorage.setItem('amma_user', JSON.stringify(user));
  updateApp();
  closeSettings();

}

function handleLogout() {
  if (confirm('Are you sure you want to reset your profile? All data will be cleared.')) {
    localStorage.clear();
    window.location.reload();
  }
}

/* DATA */
let GEMINI_API_KEY = "AIzaSyCt1puIe29cEH0p8GB44vAu2M4OcHE3SNE"; // Placeholder - Recommend user uses their own valid key if this one fails

// Simulated AI Responses for Demo Mode
const DEMO_AI = {
  "வாந்தி": "கர்ப்ப காலத்தில் வாந்தி (Morning Sickness) வருவது இயல்பானது அம்மா. இஞ்சி டீ குடிக்கலாம், அல்லது எலுமிச்சை பழத்தை நுகரலாம். அதிக காரமான உணவுகளை தவிர்க்கவும். 🍋",
  "உணவு": "சத்தான காய்கறிகள், கீரைகள் மற்றும் பழங்களை அதிகம் உண்ணுங்கள். இரும்புச்சத்து மற்றும் கால்சியம் நிறைந்த உணவுகள் மிக முக்கியம். 🥦🍎",
  "வலி": "லேசான இடுப்பு வலி வரலாம். ஆனால் அதிக வலி அல்லது ரத்தப்போக்கு இருந்தால் உடனே 'SOS' பட்டனை அழுத்தி உதவி கோரவும். 🏥",
  "தூக்கம்": "இடது பக்கம் சரிந்து தூங்குவது (Left Side Sleeping) குழந்தைக்கு ரத்த ஓட்டத்தை அதிகரிக்கும். வசதியான தலையணைகளை பயன்படுத்துங்கள். 😴",
  "சத்த": "குழந்தைக்கு இப்போது உங்கள் சத்தம் கேட்கும். நல்ல பாடல்களை கேளுங்கள், குழந்தையிடம் அன்பாக பேசுங்கள். 🎵",
  "இரும்பு": "இரும்பு மாத்திரை தினமும் காலை சாப்பிட்ட பிறகு எடுங்கள். முருங்கை கீரை, கொள்ளு போன்ற உணவுகளும் இரும்பு தரும். 💊",
  "கால்சியம்": "கால்சியம் குழந்தையின் எலும்புகளுக்கு மிக முக்கியம். ராகி கஞ்சி, பால், தயிர் அதிகம் குடிக்கவும். 🥛",
  "புரதம்": "புரதம் குழந்தை வளர்ச்சிக்கு அவசியம். மீன், முட்டை, கொள்ளு, பருப்பு வகைகள் சாப்பிடுங்கள். 🐟",
  "நடை": "தினமும் 30 நிமிட நடை பயிற்சி செய்யுங்கள். இது உடல் ஆரோக்கியத்திற்கு மிக நல்லது. 🚶‍♀️",
  "அசைவு": "குழந்தையின் அசைவை தினமும் கவனியுங்கள். ஒரு மணி நேரத்தில் 10 முறை அசைய வேண்டும். இல்லையென்றால் மருத்துவரிடம் சொல்லுங்கள்.",
  "வீக்கம்": "கால் வீக்கம் இருந்தால் கால்களை உயர்த்தி வையுங்கள். அதிக வீக்கம் இருந்தால் மருத்துவரிடம் செல்லுங்கள்.",
  "குமட்டல்": "குமட்டல் இருந்தால் சிறிய அளவில் அடிக்கடி சாப்பிடுங்கள். இஞ்சி டீ மிக நல்லது. 🍵",
  "தலைவலி": "லேசான தலைவலி வரலாம். ஆனால் தீவிர தலைவலி அல்லது கண் மங்கல் இருந்தால் உடனே மருத்துவரிடம் செல்லுங்கள்.",
  "தண்ணீர்": "தினமும் 8-10 கிளாஸ் தண்ணீர் குடிக்கவும். இது குழந்தைக்கு மிக முக்கியம். 💧",
  "பிரசவம்": "பிரசவம் பற்றி பயப்படாதீர்கள். மருத்துவரின் ஆலோசனைப்படி தயார்படுங்கள். பிரசவ பை தயார் செய்யுங்கள்.",
  "பால்": "பிரசவத்திற்கு பிறகு தாய்பால் மட்டுமே குழந்தைக்கு கொடுங்கள். இது குழந்தைக்கு மிக நல்லது. 🤱",
  "மருத்துவர்": "மருத்துவரை தவறாமல் சந்தியுங்கள். கர்ப்ப காலத்தில் மருத்துவ சோதனைகள் மிக முக்கியம். 🏥",
  "உடல் எடை": "கர்ப்ப காலத்தில் எடை அதிகரிப்பது இயல்பானது. மருத்துவரின் ஆலோசனைப்படி கவனியுங்கள்.",
  "இரத்த அழுத்தம்": "இரத்த அழுத்தத்தை தவறாமல் சோதிக்கவும். அதிக இரத்த அழுத்தம் இருந்தால் மருத்துவரிடம் சொல்லுங்கள்.",
  "நீரிழிவு": "கர்ப்ப கால நீரிழிவு நோய் வரலாம். சர்க்கரை அதிகமான உணவுகளை குறைக்கவும்.",
  "default": "வணக்கம் அம்மா! நான் உங்கள் கர்ப்ப கால AI உதவியாளர். உங்கள் கேள்விக்கு பதில் சொல்ல முயற்சிக்கிறேன். மிக முக்கியமான விஷயங்களுக்கு மருத்துவரிடம் கேளுங்கள். 🌸"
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
const wkInfo = {
  1: { e: '🌱', i: 'கரு உருவாகிறது. Fertilization occurs.' },
  2: { e: '✨', i: 'உயிரணுக்கள் வளரத் தொடங்குகின்றன. Cell division begins.' },
  3: { e: '🧬', i: 'உங்கள் குழந்தையின் DNA தீர்மானிக்கப்படுகிறது. DNA is set.' },
  4: { e: '🫘', i: 'இதயம் துடிக்கத் தொடங்குகிறது. Heart begins to beat.' },
  5: { e: '💉', i: 'ரத்த ஓட்டம் ஆரம்பிக்கிறது. Blood circulation starts.' },
  6: { e: '👂', i: 'காதுகள் மற்றும் கண்கள் உருக் கொள்கின்றன. Ears/eyes form.' },
  7: { e: '🧠', i: 'மூளை வளர்ச்சி வேகமாக நடக்கிறது. Brain develops rapidly.' },
  8: { e: '🍓', i: 'விரல்கள் உருவாகின்றன. Fingers forming.' },
  9: { e: '🦵', i: 'கை கால்கள் அசையத் தொடங்குகின்றன. Limbs starting to move.' },
  10: { e: '🦷', i: 'பற்களின் மொட்டுகள் உருவாகின்றன. Tooth buds forming.' },
  11: { e: '🦴', i: 'எலும்புகள் கடினமாகத் தொடங்குகின்றன. Bones hardening.' },
  12: { e: '🍋', i: 'முதல் trimester முடிகிறது. End of 1st trimester.' },
  13: { e: '🗳️', i: 'குழந்தை இப்போது முழுமையாக உருவானது. Fully formed baby.' },
  14: { e: '👅', i: 'சுவை மொட்டுகள் உருவாகின்றன. Taste buds develop.' },
  15: { e: '💡', i: 'குழந்தை ஒளியை உணர முடியும். Baby can sense light.' },
  16: { e: '🥑', i: 'குழந்தை நகர்கிறது! Baby moving now!' },
  17: { e: '👣', i: 'கைரேகைகள் தோன்றுகின்றன. Fingerprints appearing.' },
  18: { e: '👂', i: 'குழந்தையால் சத்தம் கேட்க முடியும். Baby can hear.' },
  19: { e: '🛡️', i: 'பாதுகாப்பான மெல்லிய தோல் படலம். Vernix caseosa forms.' },
  20: { e: '🍌', i: 'பாதி பயணம் முடிந்தது! Halfway there.' },
  21: { e: '🦶', i: 'குழந்தை உதைக்கத் தொடங்கும். Kick counts start soon.' },
  22: { e: '💋', i: 'உதடுகள் மற்றும் கண் இமைகள் தெளிவாகும். Lips/brows clear.' },
  23: { e: '🥑', i: 'குழந்தை உங்கள் குரலை அடையாளம் காணும். Recognizes voice.' },
  24: { e: '🌽', i: 'நுரையீரல் வளர்கின்றன. Lungs developing. Eyes opening.' },
  25: { e: '💤', i: 'குழந்தை தூங்கும் பழக்கத்தை பெறும். Sleep cycles start.' },
  26: { e: '👃', i: 'மூச்சு விடும் பயிற்சி தொடங்கும். Inhaling amnio fluid.' },
  27: { e: '👁️', i: 'கண்கள் திறக்கின்றன. Eyes can open and close.' },
  28: { e: '🍆', i: 'மூன்றாம் trimester தொடங்குகிறது!' },
  29: { e: '🌡️', i: 'உடல் வெப்பநிலையை சீராக்க முடியும். Regulates temp.' },
  30: { e: '🧠', i: 'மூளை மடிப்புகள் உருவாகின்றன. Brain folds develop.' },
  31: { e: '🌟', i: 'ஐந்து புலன்களும் வேலை செய்கின்றன. All 5 senses work.' },
  32: { e: '🥥', i: 'குழந்தை திரும்புகிறது. Baby turning head-down.' },
  33: { e: '🦴', i: 'எலும்புகள் வலுவடைந்து வருகின்றன. Stronger bones.' },
  34: { e: '🛡️', i: 'நோய் எதிர்ப்பு சக்தி கிடைக்கிறது. Getting immunity.' },
  35: { e: '🍑', i: 'குழந்தை குண்டாகத் தொடங்குகிறது. Gaining baby fat.' },
  36: { e: '🎃', i: 'கிட்டத்தட்ட தயார்! Lungs fully mature.' },
  37: { e: '🏁', i: 'குழந்தை முழு வளர்ச்சியடைந்தது. Full term baby.' },
  38: { e: '👶', i: 'எந்த நேரத்திலும் வரலாம். Can arrive any time.' },
  39: { e: '🤱', i: 'தாய்மைக்கு தயாராகுங்கள்! Prepare for birth.' },
  40: { e: '👶', i: 'குழந்தை பிறக்க தயார்! Baby ready!' }
};

/* ======================================================
   GOVERNMENT MATERNAL SCHEMES DATA
====================================================== */
const schemesData = [
  {
    id: 's1', type: 'central', cat: ['cash', 'nutrition'],
    em: '🤰', col: '#F43F5E',
    name: 'PM Matru Vandana Yojana (PMMVY)',
    tamil: 'பிரதம மந்திரி மாதுரு வந்தனா யோஜனா',
    badge: '💰 Rs.5,000 பண உதவி',
    desc: 'கர்ப்பிணி மற்றும் தாய்ப்பால் ஊட்டும் தாய்மார்களுக்கு மத்திய அரசு Rs.5,000 வழங்குகிறது. முதல் குழந்தைக்கு மட்டும்.',
    benefits: ['Rs.1,000 — கர்ப்பம் பதிவு செய்த பிறகு', 'Rs.2,000 — 6 மாத antenatal check-up பிறகு', 'Rs.2,000 — குழந்தை பிறந்து BCG/OPV/DPT தடுப்பூசி பிறகு'],
    who: 'வயது 19+ கர்ப்பிணி பெண்கள். முதல் உயிரோடு பிறந்த குழந்தை.',
    how: 'அருகில் உள்ள Anganwadi / PHC-ல் விண்ணப்பிக்கவும். Aadhar, Bank account தேவை.',
    link: 'https://pmmvy.wcd.gov.in/'
  },
  {
    id: 's2', type: 'central', cat: ['nutrition'],
    em: '🍱', col: '#14B8A6',
    name: 'ICDS — Anganwadi Nutrition Programme',
    tamil: 'ஒருங்கிணைந்த குழந்தை வளர்ச்சி திட்டம் (ICDS)',
    badge: '🍱 இலவச ஊட்டச்சத்து',
    desc: 'Anganwadi மையம் மூலம் கர்ப்பிணி மற்றும் தாய்ப்பால் ஊட்டும் தாய்மார்களுக்கு இலவச சத்துணவு வழங்கப்படுகிறது.',
    benefits: ['தினமும் இலவச சத்துணவு பொட்டலம்', 'இரும்பு மற்றும் ஃபோலிக் அமிலம் மாத்திரை', 'எடை கண்காணிப்பு & சுகாதார ஆலோசனை', 'தடுப்பூசி சேவை'],
    who: '6 மாதம் கர்ப்பமான அனைத்து பெண்களும்.',
    how: 'அருகில் உள்ள Anganwadi மையத்தில் பதிவு செய்யவும். இலவசம்!',
    link: ''
  },
  {
    id: 's3', type: 'state', cat: ['cash'],
    em: '🌸', col: '#f5a623',
    name: 'Dr. Muthulakshmi Reddy Maternity Benefit Scheme',
    tamil: 'டாக்டர் முத்துலக்ஷ்மி ரெட்டி மகப்பேறு உதவித் திட்டம்',
    badge: '💰 Rs.18,000 பண உதவி',
    desc: 'தமிழ்நாடு அரசு BPL கர்ப்பிணி தாய்மார்களுக்கு Rs.18,000 வரை நிதி உதவி வழங்குகிறது.',
    benefits: ['Rs.4,000 — கர்ப்பம் 8-வது மாதத்தில்', 'Rs.6,000 — பிரசவத்திற்கு பிறகு (பெண் குழந்தை Rs.8,000)', 'Rs.4,000 — குழந்தைக்கு 3 மாதத்தில்', 'Rs.4,000 — குழந்தைக்கு 1 வயதில் (பெண் குழந்தை Rs.6,000)'],
    who: 'BPL குடும்ப பெண்கள், வருமான சான்றிதழ் தேவை. அரசு மருத்துவமனையில் பிரசவம் வேண்டும்.',
    how: 'அருகில் உள்ள Government Hospital / PHC-ல் விண்ணப்பிக்கவும்.',
    link: ''
  },
  {
    id: 's4', type: 'state', cat: ['nutrition', 'cash'],
    em: '🥛', col: '#FF85A1',
    name: 'Amma Baby Care Kit',
    tamil: 'அம்மா குழந்தை பராமரிப்பு கிட்',
    badge: '🎁 இலவச Baby Kit',
    desc: 'தமிழ்நாடு அரசு அரசு மருத்துவமனைகளில் பிரசவிக்கும் தாய்மார்களுக்கு இலவச Baby Kit வழங்குகிறது.',
    benefits: ['குழந்தைக்கு ஆடைகள், போர்வை', 'தாய்க்கு சேலை & நைட்டி', 'Baby oil, soap, powder', 'தொட்டில் & அத்தியாவசிய பொருட்கள்'],
    who: 'அரசு மருத்துவமனையில் பிரசவிக்கும் அனைத்து தாய்மார்களும்.',
    how: 'அரசு மருத்துவமனையில் பிரசவிக்கும்போது தானாக வழங்கப்படும்.',
    link: ''
  },
  {
    id: 's5', type: 'central', cat: ['nutrition'],
    em: '🏥', col: '#14B8A6',
    name: 'Janani Suraksha Yojana (JSY)',
    tamil: 'ஜனனி சுரக்ஷா யோஜனா (JSY)',
    badge: '💰 Rs.1,400 பிரசவ உதவி',
    desc: 'BPL / SC / ST கர்ப்பிணிகளுக்கு அரசு மருத்துவமனையில் பிரசவிக்க ஊக்குவிக்கும் மத்திய திட்டம்.',
    benefits: ['நகர்ப்புறம்: Rs.1,000 பண உதவி', 'கிராமப்புறம்: Rs.1,400 பண உதவி', 'ASHA worker Rs.600 (Rural) ஊக்கத்தொகை', 'இலவச மருத்துவமனை பிரசவம்'],
    who: 'BPL பெண்கள், SC/ST தாய்மார்கள். அரசு மருத்துவமனையில் பிரசவம் கட்டாயம்.',
    how: 'அருகில் உள்ள ANM / ASHA worker-இடம் கேளுங்கள். BPL card, Aadhar தேவை.',
    link: ''
  },
  {
    id: 's6', type: 'state', cat: ['cash'],
    em: '👩‍⚕️', col: '#ff6b8a',
    name: 'Tamil Nadu Maternity Leave Protection',
    tamil: 'தமிழ்நாடு மகப்பேறு விடுப்பு சட்டம்',
    badge: '📋 26 வார முழு விடுப்பு',
    desc: 'தமிழ்நாடு பெண் தொழிலாளர்களுக்கு 26 வாரம் முழு ஊதியத்துடன் மகப்பேறு விடுப்பு வழங்குகிறது.',
    benefits: ['26 வார முழு ஊதிய விடுப்பு', 'மூன்றாம் குழந்தைக்கு 12 வார விடுப்பு', 'தத்தெடுப்பு — 12 வார விடுப்பு', 'Miscarriage — 6 வார விடுப்பு'],
    who: 'அமைவு தொழிலாளர், கட்டமைப்புத் துறை பெண்கள்.',
    how: 'பணியிடத்தில் HR மேலாளரிடம் கேளுங்கள். ESI / Provident Fund பதிவு தேவை.',
    link: ''
  },
  {
    id: 's7', type: 'central', cat: ['nutrition'],
    em: '🤱', col: '#34d399',
    name: 'Pradhan Mantri Surakshit Matritva Abhiyan (PMSMA)',
    tamil: 'பிரதம மந்திரி சுரக்ஷித் மாத்ரித்வா அபியான்',
    badge: '🩺 இலவச Antenatal Check-up',
    desc: 'ஒவ்வொரு மாதமும் 9-ம் தேதி இலவச antenatal check-up — Blood test, Ultrasound, BP, Weight அனைத்தும் இலவசம்.',
    benefits: ['Blood test — Hb, Blood Group, HIV, Syphilis', 'Ultrasound scan — இலவசம்', 'BP & Weight check', 'Iron / Calcium மாத்திரை வழங்கல்'],
    who: 'அனைத்து கர்ப்பிணி பெண்களும் — BPL / APL பேதமில்லை.',
    how: 'அருகில் உள்ள PHC / District Hospital-ல் ஒவ்வொரு மாதம் 9-ம் தேதி செல்லுங்கள்.',
    link: ''
  },
  {
    id: 's8', type: 'state', cat: ['cash', 'nutrition'],
    em: '🏫', col: '#f5a623',
    name: 'Kalaignar Magalir Urimai Thittam',
    tamil: 'கலைஞர் மகளிர் உரிமை திட்டம்',
    badge: '💰 Rs.1,000 / மாதம்',
    desc: 'தமிழ்நாடு அரசு BPL குடும்பத்தில் உள்ள பெண்களுக்கு மாதம் Rs.1,000 நிதி உதவி வழங்குகிறது.',
    benefits: ['மாதம் Rs.1,000 நேரடி வங்கி கணக்கில்', 'ஆண்டுக்கு Rs.12,000', 'BPL ration card உள்ள அனைத்து பெண்களுக்கும்'],
    who: '21 வயது மேல் உள்ள BPL பெண்கள். ration card, Aadhar தேவை.',
    how: 'அருகில் உள்ள Ration Shop / Village Administrative Office-ல் பதிவு செய்யவும்.',
    link: ''
  },
];

let schCurrentFilter = 'all';

function renderSchemes(filter) {
  filter = filter || 'all';
  schCurrentFilter = filter;
  const filtered = filter === 'all'
    ? schemesData
    : schemesData.filter(s => s.cat.includes(filter) || s.type === filter);
  const el = document.getElementById('sch-list');
  if (!el) return;
  el.innerHTML = filtered.map(s => `
    <div class="sch-card" id="schcard-${s.id}">
      <div class="sch-card-top">
        <div class="sch-card-ico" style="background:${s.col}22;border:1.5px solid ${s.col}44">${s.em}</div>
        <div class="sch-card-info">
          <div class="sch-badge" style="background:${s.col}22;color:${s.col};border:1px solid ${s.col}33">${s.badge}</div>
          <div class="sch-name">${s.name}</div>
          <div class="sch-tamil">${s.tamil}</div>
        </div>
        <span class="sch-type-tag ${s.type}">${s.type === 'central' ? '🇮🇳 மத்திய' : 'TN மாநில'}</span>
      </div>
      <div class="sch-desc">${s.desc}</div>
      <div class="sch-expand" id="schexp-${s.id}" style="display:none">
        <div class="sch-section-hd">Benefits — நன்மைகள்</div>
        <ul class="sch-ul">${s.benefits.map(b => '<li>' + b + '</li>').join('')}</ul>
        <div class="sch-section-hd">Eligibility — யாருக்கு?</div>
        <div class="sch-sec-txt">${s.who}</div>
        <div class="sch-section-hd">How to Apply — எப்படி பெறுவது?</div>
        <div class="sch-sec-txt">${s.how}</div>
        ${s.link ? '<a href="' + s.link + '" target="_blank" class="sch-link-btn">Official Website</a>' : ''}
      </div>
      <button class="sch-toggle-btn" id="schbtn-${s.id}" onclick="toggleScheme('${s.id}')">More Details</button>
    </div>`).join('');
}

function toggleScheme(id) {
  const exp = document.getElementById('schexp-' + id);
  const btn = document.getElementById('schbtn-' + id);
  const isOpen = exp.style.display !== 'none';
  exp.style.display = isOpen ? 'none' : 'block';
  btn.textContent = isOpen ? 'More Details' : 'Close';
  btn.style.color = isOpen ? '' : 'var(--rose)';
}

function filterSchemes(filter, el) {
  document.querySelectorAll('.sch-ftag').forEach(t => t.classList.remove('active'));
  if (el) el.classList.add('active');
  renderSchemes(filter);
}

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
     return;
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

      };
      rec.onerror = () => { };
      rec.onend = () => { btn.textContent = '🎤'; btn.style.borderColor = ''; btn.style.color = ''; };
    })
    .catch(() => {});
}
function selIco(el, ico) {
  document.querySelectorAll('.rem-ico-opt').forEach(x => x.classList.remove('selected'));
  el.classList.add('selected'); selRemIco = ico;
}
function saveNewRem() {
  const name = document.getElementById('rem-name').value.trim();
  const time = document.getElementById('rem-time').value;
  if (!name) { return; }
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

}
function delRem(idx) {
  customRems.splice(idx, 1);
  localStorage.setItem('amma_rems', JSON.stringify(customRems));
  renderRem();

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

}
function renderPersonalizedDiet() {
  if (!user || !user.weight || !user.height) {
    document.getElementById('diet-plan-container').innerHTML = `
      <div class="dp-card" style="border-left-color: var(--gold)">
        <div class="dp-h">உணவுத் திட்டத்தை இயக்கவும்</div>
        <div class="dp-sub">அமைப்புகளில் உங்கள் எடை மற்றும் உயரத்தை சேர்த்தால் சிறந்த உணவுத் திட்டத்தை வழங்க முடியும்.</div>
        <button class="addb" onclick="openSettings()">Profile Update</button>
      </div>`;
    return;
  }

  const bmi = (user.weight / ((user.height / 100) ** 2)).toFixed(1);
  let status = "சாதாரண எடை (Normal)";
  let statusColor = "var(--rose2)";
  let recommendations = [];

  if (bmi < 18.5) {
    status = "குறைவான எடை (Underweight)";
    statusColor = "var(--blue)";
    recommendations = [
      { i: '🥚', t: 'புரதம் அவசியம்', m: 'முட்டை, பால் மற்றும் பருப்பு வகைகளை அதிகம் சேர்க்கவும்.' },
      { i: '🥥', t: 'நல்ல கொழுப்புகள்', m: 'தேங்காய், நிலக்கடலை மற்றும் எள் உருண்டை சாப்பிடவும்.' }
    ];
  } else if (bmi > 25) {
    status = "அதிக எடை (Overweight)";
    statusColor = "var(--red)";
    recommendations = [
      { i: '🥗', t: 'காய்கறிகள் அதிகம்', m: 'எண்ணெய் மற்றும் இனிப்பு உணவுகளை குறைக்கவும். கீரைகள் அதிகம் எடுக்கவும்.' },
      { i: '💧', t: 'நீர்ச்சத்து', m: 'அடிக்கடி தண்ணீர் குடிக்கவும், பழச்சாறுகளை சர்க்கரை இன்றி குடிக்கவும்.' }
    ];
  } else {
    recommendations = [
      { i: '🌾', t: 'சீரான உணவு', m: 'ராகி, கம்பு போன்ற சிறுதானியங்களை உணவில் சேர்க்கவும்.' },
      { i: '🍎', t: 'பழங்கள்', m: 'தினமும் ஒரு சீசன் பழம் (ஆப்பிள், கொய்யா, மாதுளை) சாப்பிடவும்.' }
    ];
  }

  // Week based additions
  if (user.week > 28) {
    recommendations.push({ i: '🥛', t: 'கால்சியம் கூடுதல்', m: 'குழந்தை வளர்ச்சிக்கு பால், தயிர் மற்றும் மீன் வகைகள் மிக முக்கியம்.' });
  } else {
    recommendations.push({ i: '🌿', t: 'இரும்புச் சத்து', m: 'முருங்கை கீரை மற்றும் பேரீச்சம்பழம் இரும்புச்சத்தை அதிகரிக்கும்.' });
  }

  document.getElementById('diet-plan-container').innerHTML = `
    <div class="dp-card">
      <div class="dp-h">உங்களின் இன்றைய உணவுத் திட்டம்</div>
      <div class="dp-sub">தனிப்பயனாக்கப்பட்ட ஆரோக்கிய ஆலோசனை</div>
      
      <div class="dp-bmi-box">
        <div>
          <div class="dp-bmi-lbl">உடல் நிலை (Status)</div>
          <div class="dp-bmi-v" style="color:${statusColor}">${status}</div>
        </div>
        <div>
          <div class="dp-bmi-lbl">BMI Score</div>
          <div class="dp-bmi-v">${bmi}</div>
        </div>
      </div>

      <div class="dp-list">
        ${recommendations.map(r => `
          <div class="dp-item">
            <div class="dp-ico">${r.i}</div>
            <div class="dp-det">
              <div class="dp-det-t">${r.t}</div>
              <div class="dp-det-m">${r.m}</div>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `;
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

}
function fFood(t, el) { document.querySelectorAll('.ftg').forEach(x => x.classList.remove('active')); el.classList.add('active'); renderFood(t); }
let playingIdx = null;

function renderEdu() {
  document.getElementById('edu-list').innerHTML = eduData.map((e, i) => `
    <div class="ei">
      <div class="eib" style="background:linear-gradient(135deg,${e.g})">${e.em}</div>
      <div class="eib2">
        <div class="eit">${e.t}</div><div class="eis">${e.s}</div>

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
  if (!('speechSynthesis' in window)) { return; }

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


    u.lang = 'ta-IN'; u.rate = .85; u.pitch = 1.05;

    u.onend = () => {
      currentSection++;
      speakNext();
    };

    u.onerror = (err) => {
      console.error("Speech error:", err);
      playingIdx = null;
      renderEdu();

    };

    window.speechSynthesis.speak(u);
  }

  // Initial start
  setTimeout(() => {
    speakNext();
    e.p = 100; e.done = true;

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

/* TIMELINE TOGGLE */
let currentTlView = 'grid';

function switchTlView(view) {
  currentTlView = view;
  const gridView = document.getElementById('tl-grid-view');
  const journeyView = document.getElementById('tl-journey-view');
  const btnGrid = document.getElementById('tl-btn-grid');
  const btnJrny = document.getElementById('tl-btn-journey');

  if (view === 'grid') {
    gridView.style.display = 'block';
    journeyView.style.display = 'none';
    btnGrid.classList.add('active');
    btnJrny.classList.remove('active');
  } else {
    gridView.style.display = 'none';
    journeyView.style.display = 'block';
    btnGrid.classList.remove('active');
    btnJrny.classList.add('active');
    renderJourney();
  }
}

/* JOURNEY TIMELINE DATA & RENDER */
const journeyMilestones = [
  { week: 1, tri: 1, e: '🌱', t: 'கரு உருவாகிறது', en: 'Conception', tip: 'ஃபோலிக் அமிலம் ஆரம்பியுங்கள்.' },
  { week: 4, tri: 1, e: '❤️', t: 'இதயம் துடிக்கிறது', en: 'Heart Beating', tip: 'முதல் antenatal check-up திட்டமிடுங்கள்.' },
  { week: 8, tri: 1, e: '🤲', t: 'விரல்கள் உருவாகின்றன', en: 'Fingers Forming', tip: 'குமட்டல் இயல்பானது — இஞ்சி டீ குடிக்கலாம்.' },
  { week: 12, tri: 1, e: '🍋', t: 'முதல் trimester முடிந்தது!', en: '1st Trimester Complete', tip: 'Nuchal scan செய்யுங்கள்.' },
  { week: 16, tri: 2, e: '🥑', t: 'குழந்தை அசைகிறது!', en: 'Baby Moving', tip: 'Iron tablet தினமும் மறக்காதீர்கள்.' },
  { week: 20, tri: 2, e: '🍌', t: 'பாதி பயணம் முடிந்தது!', en: 'Halfway There!', tip: 'Anomaly scan செய்யுங்கள்.' },
  { week: 24, tri: 2, e: '🌽', t: 'நுரையீரல் வளர்கிறது', en: 'Lungs Developing', tip: 'Glucose test பற்றி மருத்துவரிடம் கேளுங்கள்.' },
  { week: 27, tri: 3, e: '🍆', t: 'மூன்றாம் trimester!', en: '3rd Trimester Begins', tip: 'பிரசவ வகுப்புகளில் சேருங்கள்.' },
  { week: 32, tri: 3, e: '🥥', t: 'குழந்தை திரும்புகிறது', en: 'Baby Turning Head-Down', tip: 'பிரசவ பை தயார் செய்யுங்கள்.' },
  { week: 36, tri: 3, e: '✨', t: 'நுரையீரல் தயாராகிறது', en: 'Lungs Maturing', tip: 'மருத்துவமனை தேர்வு செய்யுங்கள்.' },
  { week: 40, tri: 3, e: '👶', t: 'குழந்தை பிறக்க தயார்!', en: 'Baby Ready!', tip: 'பயப்படாதீர்கள். நீங்கள் தயார்!' },
];

const triColors = {
  1: { col: '#a78bfa', bg: 'rgba(167,139,250,0.12)', border: 'rgba(167,139,250,0.3)', label: '1st Trimester · வார 1–13' },
  2: { col: '#4fa3ff', bg: 'rgba(79,163,255,0.12)', border: 'rgba(79,163,255,0.3)', label: '2nd Trimester · வார 14–26' },
  3: { col: '#34d399', bg: 'rgba(52,211,153,0.12)', border: 'rgba(52,211,153,0.3)', label: '3rd Trimester · வார 27–40' },
};

function renderJourney() {
  const uw = user ? user.week : 24;
  let lastTri = 0;
  let html = '';

  journeyMilestones.forEach((m, idx) => {
    const tc = triColors[m.tri];
    if (m.tri !== lastTri) {
      if (lastTri !== 0) html += `</div>`; // close prev tri group
      html += `<div class="jrny-tri-group">
        <div class="jrny-tri-label" style="color:${tc.col}">${tc.label}</div>`;
      lastTri = m.tri;
    }

    const isPast = m.week < uw;
    const isNow = m.week === uw || (idx < journeyMilestones.length - 1 && uw > m.week && uw < journeyMilestones[idx + 1].week);
    const isFuture = !isPast && !isNow;

    const stateClass = isPast ? 'past' : isNow ? 'now' : 'future';
    const dotColor = isPast ? tc.col : isNow ? 'var(--rose)' : 'var(--muted)';

    html += `
      <div class="jrny-item ${stateClass}" onclick="showWk(${m.week}); switchTlView('grid')">
        <div class="jrny-dot-col">
          <div class="jrny-dot" style="background:${dotColor}; box-shadow:${isNow ? `0 0 0 5px rgba(255,107,138,0.2)` : 'none'}">
            ${isPast ? '✓' : ''}
          </div>
          ${idx < journeyMilestones.length - 1 ? `<div class="jrny-line" style="background:${isPast ? tc.col : 'var(--border2)'}"></div>` : ''}
        </div>
        <div class="jrny-card" style="border-color:${isNow ? 'var(--rose)' : isFuture ? 'var(--border)' : tc.border}; background:${isNow ? 'rgba(255,107,138,0.07)' : 'var(--card)'}">
          <div class="jrny-week-tag" style="color:${dotColor}">வாரம் ${m.week}</div>
          <div class="jrny-top">
            <span class="jrny-em">${m.e}</span>
            <div>
              <div class="jrny-title">${m.t}</div>
              <div class="jrny-en">${m.en}</div>
            </div>
            ${isNow ? '<span class="jrny-you-badge">← நீங்கள்</span>' : ''}
          </div>
          ${!isFuture ? `<div class="jrny-tip">\ud83d\udca1 ${m.tip}</div>` : ''}
        </div>
      </div>`;
  });

  if (lastTri !== 0) html += `</div>`; // close last tri group
  document.getElementById('jrny-list').innerHTML = html;
}

/* NAV */
function goTo(p) {
  document.querySelectorAll('.page').forEach(x => x.classList.remove('active'));
  document.querySelectorAll('.nb').forEach(x => x.classList.remove('active'));
  document.getElementById('page-' + p).classList.add('active');
  const nb = document.getElementById('nb-' + p); if (nb) nb.classList.add('active');
  if (p === 'chat' && document.getElementById('cmsg').children.length === 0) initChat();
}

/* UTILS */


function speak(tx) {
  if (!('speechSynthesis' in window)) { return; }

  // Visual advice as fallback (7 seconds display)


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
    if (e.error === 'not-allowed') {}
    else if (e.error === 'voice-unavailable') {}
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
    return;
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
  if (!liveCoords) { return; }
  const { lat, lng } = liveCoords;
  const mapsLink = `https://maps.google.com/?q=${lat},${lng}`;
  const msg = `📍 என் நேரடி இருப்பிடம்:\n${mapsLink}\n\nAmmA App மூலம் அனுப்பப்பட்டது 🌸`;
  window.open('https://wa.me/' + user.phone + '?text=' + encodeURIComponent(msg), '_blank');
  addLocHistory('📤', 'WhatsApp Location Shared', lat.toFixed(5) + ', ' + lng.toFixed(5));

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
  document.getElementById('sos-age-disp').textContent = user.age || '—';
  document.getElementById('sos-weight-disp').textContent = user.weight || '—';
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
    '🤰 கர்ப்ப வாரம்: ' + week + '\n' +
    '📅 வயது: ' + (user.age || '—') + '\n' +
    '⚖️ உடல் எடை: ' + (user.weight || '—') + ' kg\n' +
    '📏 உயரம்: ' + (user.height || '—') + ' cm\n\n' +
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
      <div class="mav"><img src="assets/logo.png" style="width:100%;height:100%;object-fit:contain"></div>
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
      <div class="mav"><img src="assets/logo.png" style="width:100%;height:100%;object-fit:contain"></div>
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
    const currentSYS = SYS + `\n\nDYNAMIC CONTEXT:\nThe mother is currently in Week ${user.week} of her pregnancy. Her weight is ${user.weight || 'unknown'} kg and height is ${user.height || 'unknown'} cm. Use this to provide specific advice for this stage.`;

    let data;
    try {
      const resFlash = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: hist,
          systemInstruction: { parts: [{ text: currentSYS }] },
          generationConfig: { maxOutputTokens: 1000, temperature: 0.7 }
        })
      });
      data = await resFlash.json();
      if (!resFlash.ok || !data.candidates) throw new Error(data.error?.message || "Flash failed");
    } catch (e) {
      console.warn("Gemini 1.5 Flash failed, trying Pro fallback...", e);

      // FOR v1 (PRO FALLBACK), we must merge system instruction into the FIRST USER message 
      // to avoid consecutive 'user' roles error.
      const modifiedHist = [...hist];
      if (modifiedHist.length > 0 && modifiedHist[0].role === 'user') {
        const firstMsg = modifiedHist[0].parts[0].text;
        modifiedHist[0] = {
          role: 'user',
          parts: [{ text: `SYSTEM INSTRUCTION: ${currentSYS}\n\nUSER QUESTION: ${firstMsg}` }]
        };
      }

      const resPro = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-pro:generateContent?key=${GEMINI_API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          contents: modifiedHist,
          generationConfig: { maxOutputTokens: 1000, temperature: 0.7 }
        })
      });
      data = await resPro.json();
    }

    if (!data.candidates) {
      const errMsg = data.error?.message || 'Invalid API Response';
      console.error('Gemini Final Error:', data.error);
      throw new Error(errMsg);
    }

    rmTyping();

    const reply = data.candidates?.[0]?.content?.parts?.[0]?.text;

    if (reply) {
      hist.push({ role: 'model', parts: [{ text: reply }] });
      addBot(reply);
      speak(reply);
    } else {
      addBot('மன்னிக்கவும், பதில் கிடைக்கவில்லை. உங்கள் கேள்வியை மாற்றி கேளுங்கள்.');
    }
  } catch (e) {
    console.error('Fetch error:', e);
    rmTyping();



    // FALLBACK TO DEMO MODE
    setTimeout(() => {
      const lowTxt = tx.toLowerCase();
      let dRes = DEMO_AI["default"];

      // Check for partial matches and related keywords
      for (let key in DEMO_AI) {
        if (key !== "default" && (lowTxt.includes(key) || key.includes(lowTxt.split(' ')[0]))) {
          dRes = DEMO_AI[key];
          break;
        }
      }

      // Additional keyword matching for common terms
      const keywords = {
        "கர்ப்பம்": DEMO_AI["default"],
        "குழந்தை": DEMO_AI["சத்த"],
        "மருத்துவர்": DEMO_AI["மருத்துவர்"],
        "உணவு": DEMO_AI["உணவு"],
        "தண்ணீர்": DEMO_AI["தண்ணீர்"],
        "பிரசவம்": DEMO_AI["பிரசவம்"],
        "பால்": DEMO_AI["பால்"],
        "எடை": DEMO_AI["உடல் எடை"],
        "இரத்த": DEMO_AI["இரத்த அழுத்தம்"],
        "நீரிழிவு": DEMO_AI["நீரிழிவு"]
      };

      for (let word in keywords) {
        if (lowTxt.includes(word)) {
          dRes = keywords[word];
          break;
        }
      }

      addBot(`✨ AmmA AI (Demo Mode):\n${dRes}`);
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
        vcOn = false; btn.classList.remove('on'); btn.textContent = '🎤';
      };
      rec.onend = () => { vcOn = false; btn.classList.remove('on'); btn.textContent = '🎤'; };
    })
    .catch(() => {
    });
}

/* LOGIN LOGIC */
function handleLogin() {
  const name = document.getElementById('login-name').value.trim();
  const week = parseInt(document.getElementById('login-week').value);
  const age = document.getElementById('login-age').value.trim();
  const weight = document.getElementById('login-weight').value.trim();
  const height = document.getElementById('login-height').value.trim();
  const phone = document.getElementById('login-phone').value.trim();

  if (!name) { return; }
  if (!week || week < 1 || week > 40) { return; }
  if (!age) { return; }
  if (phone.length < 10) { return; }

  user = {
    name: name,
    ename: name,
    week: week,
    age: parseInt(age),
    weight: parseFloat(weight) || 0,
    height: parseInt(height) || 0,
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
    updateApp();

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
      updateApp();
    }
  }, 700);
}, 2700);

function openGuide() { document.getElementById('guide-ov').classList.add('open'); }
function closeGuide() { document.getElementById('guide-ov').classList.remove('open'); }

