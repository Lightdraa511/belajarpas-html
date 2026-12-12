// Mengatur layar, navigasi, form, dan tampilan hasil.
// Memakai data dari data.js dan fungsi dari quiz.js (dimuat lebih dulu di index.html).

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// State aplikasi (hanya di memori, tidak memakai localStorage)
const state = {
  screen: 'intro',
  questionIndex: 0,
  answers: QUESTIONS.map(() => null),
  shuffledOptions: createShuffledOptions(),
  participantName: '',
};

// Referensi elemen DOM
const screens = {
  intro: document.getElementById('screen-intro'),
  quiz: document.getElementById('screen-quiz'),
  form: document.getElementById('screen-form'),
  result: document.getElementById('screen-result'),
};

const btnHome = document.getElementById('btn-home');
const startButtons = document.querySelectorAll('.js-start-quiz');
const introMeta = document.getElementById('intro-meta');

const quizCounter = document.getElementById('quiz-counter');
const quizPercent = document.getElementById('quiz-percent');
const quizProgressbar = document.getElementById('quiz-progressbar');
const quizProgressFill = document.getElementById('quiz-progress-fill');
const quizQuestion = document.getElementById('quiz-question');
const quizLegend = document.getElementById('quiz-legend');
const quizOptions = document.getElementById('quiz-options');
const quizError = document.getElementById('quiz-error');
const btnQuizBack = document.getElementById('btn-quiz-back');
const btnQuizNext = document.getElementById('btn-quiz-next');

const formProgressNote = document.getElementById('form-progress-note');
const leadForm = document.getElementById('lead-form');
const inputNama = document.getElementById('input-nama');
const inputEmail = document.getElementById('input-email');
const errorNama = document.getElementById('input-nama-error');
const errorEmail = document.getElementById('input-email-error');
const btnFormBack = document.getElementById('btn-form-back');

const resultGreeting = document.getElementById('result-greeting');
const resultHeadline = document.getElementById('result-headline');
const resultTied = document.getElementById('result-tied');
const resultDescription = document.getElementById('result-description');
const resultScores = document.getElementById('result-scores');
const resultTips = document.getElementById('result-tips');
const btnRestart = document.getElementById('btn-restart');

function getAnsweredCount() {
  return state.answers.filter((item) => item !== null).length;
}

function routeToHash(screen, questionIndex) {
  if (screen === 'quiz') return `#/kuis/${questionIndex + 1}`;
  if (screen === 'form') return '#/data';
  if (screen === 'result') return '#/hasil';
  return '#/';
}

function parseHash(hash) {
  const match = /^#\/kuis\/(\d+)$/.exec(hash);
  if (match) {
    const num = Number(match[1]);
    if (num >= 1 && num <= QUESTIONS.length) {
      return { screen: 'quiz', questionIndex: num - 1 };
    }
  }
  if (hash === '#/data') return { screen: 'form', questionIndex: QUESTIONS.length - 1 };
  if (hash === '#/hasil') return { screen: 'result', questionIndex: QUESTIONS.length - 1 };
  return { screen: 'intro', questionIndex: 0 };
}

function navigate(screen, questionIndex = state.questionIndex, pushHistory = true) {
  state.screen = screen;
  state.questionIndex = questionIndex;

  if (pushHistory) {
    const nextHash = routeToHash(screen, questionIndex);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
  }

  render();
  window.scrollTo(0, 0);

  // Pindahkan fokus ke judul layar baru agar pengguna keyboard & screen reader tahu layarnya berganti
  const heading = screens[screen].querySelector('h1');
  if (heading) heading.focus({ preventScroll: true });
}

function renderIntro() {
  const answered = getAnsweredCount();
  const hasProgress = answered > 0;
  startButtons.forEach((btn) => {
    btn.textContent = hasProgress ? 'Lanjutkan Kuis' : 'Mulai Kuis';
  });
  introMeta.textContent = hasProgress
    ? `${answered} dari ${QUESTIONS.length} soal terjawab`
    : `${QUESTIONS.length} pertanyaan, sekitar 3 menit`;
}

function renderQuiz() {
  const index = state.questionIndex;
  const total = QUESTIONS.length;
  const question = QUESTIONS[index];
  const options = state.shuffledOptions[index];
  const selected = state.answers[index];
  const progress = ((index + 1) / total) * 100;

  quizCounter.textContent = `Soal ${index + 1} dari ${total}`;
  quizPercent.textContent = `${Math.round(progress)}%`;
  quizProgressbar.setAttribute('aria-valuenow', String(index + 1));
  quizProgressFill.style.transform = `scaleX(${progress / 100})`;

  quizQuestion.textContent = question.text;
  quizLegend.textContent = question.text;
  quizError.hidden = true;
  quizError.textContent = '';

  quizOptions.innerHTML = '';
  const letters = ['A', 'B', 'C'];

  options.forEach((option, optIdx) => {
    const label = document.createElement('label');
    label.className = 'option-label';

    const input = document.createElement('input');
    input.type = 'radio';
    input.name = `question-${index}`;
    input.value = option.style;
    input.checked = selected === option.style;
    input.className = 'sr-only option-input';
    input.addEventListener('change', () => {
      state.answers[index] = option.style;
      quizError.hidden = true;
      quizError.textContent = '';
    });

    const card = document.createElement('span');
    card.className = 'option-card';

    const letterEl = document.createElement('span');
    letterEl.className = 'option-letter';
    letterEl.textContent = letters[optIdx];

    const textEl = document.createElement('span');
    textEl.className = 'option-text';
    textEl.textContent = option.text;

    const checkEl = document.createElement('span');
    checkEl.className = 'option-check';
    checkEl.setAttribute('aria-hidden', 'true');
    checkEl.textContent = '✓';

    card.append(letterEl, textEl, checkEl);
    label.append(input, card);
    quizOptions.appendChild(label);
  });

  btnQuizNext.textContent = index === total - 1 ? 'Lanjut ke Data Diri' : 'Lanjut';
}

function renderForm() {
  formProgressNote.textContent = `${getAnsweredCount()} dari ${QUESTIONS.length} pertanyaan selesai`;
}

function renderResult() {
  const result = calculateResult(state.answers);

  resultGreeting.textContent = state.participantName
    ? `Hasil untuk ${state.participantName}`
    : 'Gaya belajarmu';
  resultHeadline.textContent = result.headline;

  if (result.isMixed) {
    resultTied.textContent = result.tiedNames;
    resultTied.hidden = false;
  } else {
    resultTied.hidden = true;
  }

  resultDescription.textContent = result.description;

  resultScores.innerHTML = '';
  ORDERED_STYLES.forEach((style) => {
    const count = result.counts[style];
    const total = Math.max(result.answered, 1);
    const isTop = result.winners.includes(style);

    const row = document.createElement('div');
    row.className = 'score-row';

    const header = document.createElement('div');
    header.className = 'score-row-header';

    const nameEl = document.createElement('span');
    nameEl.className = 'score-name';
    nameEl.textContent = STYLE_CONTENT[style].name;

    const valEl = document.createElement('span');
    valEl.className = isTop ? 'score-value is-top' : 'score-value';
    valEl.textContent = `${count} dari ${result.answered}`;

    header.append(nameEl, valEl);

    const track = document.createElement('div');
    track.className = 'score-bar-track';
    track.setAttribute('aria-hidden', 'true');

    const fill = document.createElement('div');
    fill.className = isTop ? 'score-bar-fill is-top' : 'score-bar-fill';
    fill.style.transform = `scaleX(${count / total})`;

    track.appendChild(fill);
    row.append(header, track);
    resultScores.appendChild(row);
  });

  resultTips.innerHTML = '';
  result.tips.forEach((tip, idx) => {
    const li = document.createElement('li');
    li.className = 'numbered-item';

    const numEl = document.createElement('span');
    numEl.className = 'item-number';
    numEl.textContent = `${idx + 1}.`;

    const pEl = document.createElement('p');
    pEl.className = 'item-body tip-body';
    pEl.textContent = tip;

    li.append(numEl, pEl);
    resultTips.appendChild(li);
  });
}

function render() {
  Object.entries(screens).forEach(([key, el]) => {
    el.hidden = key !== state.screen;
  });

  if (state.screen === 'intro') renderIntro();
  if (state.screen === 'quiz') renderQuiz();
  if (state.screen === 'form') renderForm();
  if (state.screen === 'result') renderResult();
}

function resetQuizState() {
  state.answers = QUESTIONS.map(() => null);
  state.shuffledOptions = createShuffledOptions();
  state.participantName = '';
  inputNama.value = '';
  inputEmail.value = '';
  clearFieldError(inputNama, errorNama);
  clearFieldError(inputEmail, errorEmail);
}

function setFieldError(input, errorEl, message) {
  input.setAttribute('aria-invalid', 'true');
  input.setAttribute('aria-describedby', errorEl.id);
  errorEl.textContent = message;
  errorEl.hidden = false;
}

function clearFieldError(input, errorEl) {
  input.removeAttribute('aria-invalid');
  input.removeAttribute('aria-describedby');
  errorEl.textContent = '';
  errorEl.hidden = true;
}

// Event handlers
btnHome.addEventListener('click', () => {
  if (state.screen === 'result') {
    resetQuizState();
  }
  navigate('intro', 0);
});

startButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const firstUnanswered = state.answers.findIndex((a) => a === null);
    const targetIndex = firstUnanswered === -1 ? QUESTIONS.length - 1 : firstUnanswered;
    // TODO Meta Pixel: fbq('track','ViewContent')
    navigate('quiz', targetIndex);
  });
});

btnQuizBack.addEventListener('click', () => {
  if (state.questionIndex === 0) {
    navigate('intro', 0);
  } else {
    navigate('quiz', state.questionIndex - 1);
  }
});

btnQuizNext.addEventListener('click', () => {
  if (!state.answers[state.questionIndex]) {
    quizError.textContent = 'Pilih salah satu jawaban untuk melanjutkan.';
    quizError.hidden = false;
    return;
  }
  if (state.questionIndex === QUESTIONS.length - 1) {
    navigate('form', QUESTIONS.length - 1);
  } else {
    navigate('quiz', state.questionIndex + 1);
  }
});

btnFormBack.addEventListener('click', () => {
  navigate('quiz', QUESTIONS.length - 1);
});

inputNama.addEventListener('input', () => {
  if (!errorNama.hidden) clearFieldError(inputNama, errorNama);
});

inputEmail.addEventListener('input', () => {
  if (!errorEmail.hidden) clearFieldError(inputEmail, errorEmail);
});

leadForm.addEventListener('submit', (event) => {
  event.preventDefault();

  const nama = inputNama.value.trim();
  const email = inputEmail.value.trim();
  let firstInvalid = null;

  if (nama === '') {
    setFieldError(inputNama, errorNama, 'Nama wajib diisi.');
    firstInvalid = inputNama;
  } else {
    clearFieldError(inputNama, errorNama);
  }

  if (email === '') {
    setFieldError(inputEmail, errorEmail, 'Email wajib diisi.');
    if (!firstInvalid) firstInvalid = inputEmail;
  } else if (!EMAIL_PATTERN.test(email)) {
    setFieldError(inputEmail, errorEmail, 'Format email belum lengkap, contoh: nama@email.com');
    if (!firstInvalid) firstInvalid = inputEmail;
  } else {
    clearFieldError(inputEmail, errorEmail);
  }

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  state.participantName = nama;
  // TODO Meta Pixel: fbq('track','Lead')
  navigate('result', QUESTIONS.length - 1);
});

btnRestart.addEventListener('click', () => {
  resetQuizState();
  navigate('intro', 0);
});

window.addEventListener('popstate', () => {
  const parsed = parseHash(window.location.hash);
  const allAnswered = getAnsweredCount() === QUESTIONS.length;

  if (parsed.screen === 'result' && (!allAnswered || !state.participantName)) {
    const fallbackScreen = allAnswered ? 'form' : 'intro';
    const fallbackIdx = allAnswered ? QUESTIONS.length - 1 : 0;
    window.history.replaceState(null, '', routeToHash(fallbackScreen, fallbackIdx));
    navigate(fallbackScreen, fallbackIdx, false);
    return;
  }

  if (parsed.screen === 'form' && !allAnswered) {
    const firstUnanswered = state.answers.findIndex((a) => a === null);
    const fallbackIdx = firstUnanswered === -1 ? 0 : firstUnanswered;
    window.history.replaceState(null, '', routeToHash('quiz', fallbackIdx));
    navigate('quiz', fallbackIdx, false);
    return;
  }

  navigate(parsed.screen, parsed.questionIndex, false);
});

// Render awal. State tidak disimpan, jadi saat halaman dimuat ulang
// URL dikembalikan ke awal agar sesuai dengan layar yang tampil.
if (window.location.hash && window.location.hash !== '#/') {
  window.history.replaceState(null, '', '#/');
}
render();
