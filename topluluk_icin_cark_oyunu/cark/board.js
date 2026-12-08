// State
let state = {
  spins: 3,
  score: 0,
  currentQuestion: null,
  currentOptions: null,
  currentCorrect: null,
  currentQuestionPoints: 0,
  boardState: 'idle', // idle, question, answered, answer, bankrupt, pass, gameover
  questionSent: false,
  changeUsed: false,
  playedCategories: [],
  currentCategory: null,
  isTestQuestion: false,
  isTestMode: false
};

// UI Elements (Board)
const displayScore = document.getElementById('display-score');
const displaySpins = document.getElementById('display-spins');
const questionPanel = document.getElementById('question-panel');
const displayQuestion = document.getElementById('display-question');
const optionsPanel = document.getElementById('options-panel');
const logoText = document.getElementById('logo-text');
const overlayBankrupt = document.getElementById('overlay-bankrupt');
const overlayPass = document.getElementById('overlay-pass');
const overlayGameover = document.getElementById('overlay-gameover');
const finalScore = document.getElementById('final-score');
const btnRestartGame = document.getElementById('btn-restart-game');

const quickBankruptBtn = document.getElementById('quick-bankrupt');
const quickPassBtn = document.getElementById('quick-pass');
const quickClearBtn = document.getElementById('quick-clear');
const controlBar = document.getElementById('control-bar');

const optBtns = {
  A: document.getElementById('opt-A'),
  B: document.getElementById('opt-B'),
  C: document.getElementById('opt-C'),
  D: document.getElementById('opt-D')
};
const textSpans = {
  A: document.getElementById('text-A'),
  B: document.getElementById('text-B'),
  C: document.getElementById('text-C'),
  D: document.getElementById('text-D')
};

// UI Elements (Admin)
const adminModal = document.getElementById('admin-modal');
const adminOverlay = document.getElementById('admin-overlay');
const btnCloseAdmin = document.getElementById('btn-close-admin');
const selectTheme = document.getElementById('select-theme');

const inputSpins = document.getElementById('input-spins');
const btnIncSpins = document.getElementById('btn-inc-spins');
const btnDecSpins = document.getElementById('btn-dec-spins');

const inputScore = document.getElementById('input-score');
const btnUpdateScore = document.getElementById('btn-update-score');
const btnResetGame = document.getElementById('btn-reset-game');

const btnBankrupt = document.getElementById('btn-bankrupt');
const btnPass = document.getElementById('btn-pass');

const inputWheelPoints = document.getElementById('input-wheel-points');
const btnAddPoints = document.getElementById('btn-add-points');

const selectCategory = document.getElementById('select-category');
const btnSendQuestion = document.getElementById('btn-send-question');
const btnShowAnswer = document.getElementById('btn-show-answer');
const btnClearBoard = document.getElementById('btn-clear-board');

const previewQuestion = document.getElementById('preview-question');
const previewAnswer = document.getElementById('preview-answer');

let isCategoryLocked = true;

// Confetti Effect
function createConfetti() {
  const colors = ['#ff0844', '#00c6fb', '#38f9d7', '#f6d365', '#ffb199'];
  for (let i = 0; i < 100; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
    confetti.style.animationDelay = (Math.random() * 0.5) + 's';
    document.body.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 5000);
  }
}

// Check Game Over
function checkGameOver() {
  if (!state.isTestQuestion && state.spins <= 0 && state.boardState !== 'gameover') {
    state.boardState = 'gameover';
    updateUI();
  }
}

function resetGame() {
  state.spins = 3;
  state.score = 0;
  state.currentQuestion = null;
  state.currentOptions = null;
  state.currentCorrect = null;
  state.currentQuestionPoints = 0;
  state.boardState = 'idle';
  state.questionSent = false;
  state.changeUsed = false;
  state.playedCategories = [];
  state.currentCategory = null;
  state.isTestQuestion = false;
  state.isTestMode = false;

  previewQuestion.innerText = "Henüz soru gönderilmedi.";
  previewAnswer.innerText = "";

  const selectCategory = document.getElementById('select-category');
  if (selectCategory) {
    for (let i = 0; i < selectCategory.options.length; i++) {
      if (selectCategory.options[i].value !== "") {
        selectCategory.options[i].disabled = false;
      }
    }
    selectCategory.value = "";
  }

  updateSendChangeButtons();
  updateUI();
}

// Soru gönder / değiştir buton durumlarını güncelle
function updateSendChangeButtons() {
  const btnSend = document.getElementById('btn-send-question');
  const btnChange = document.getElementById('btn-change-question');
  if (!btnSend || !btnChange) return;

  if (state.questionSent) {
    // Soru gönderildi: gönder kilitli, değiştir butonu görünür
    btnSend.disabled = true;
    btnSend.title = 'Tahta temizlenmeden yeni soru gönderilemez';
    btnChange.style.display = 'inline-flex';

    if (!state.changeUsed && state.boardState === 'question') {
      btnChange.disabled = false;
      btnChange.innerHTML = '🔄 DEĞİŞTİR (1)';
      btnChange.title = 'Soruyu bir kez değiştirebilirsiniz';
    } else {
      btnChange.disabled = true;
      btnChange.innerHTML = state.changeUsed ? '🔄 DEĞİŞTİR (0)' : '🔄 DEĞİŞTİR (1)';
      btnChange.title = state.changeUsed ? 'Değiştirme hakkınız doldu' : 'Bu aşamada soru değiştirilemez';
    }
  } else {
    // Henüz soru gönderilmedi: gönder açık, değiştir kapalı ve gizli
    btnSend.disabled = false;
    btnSend.title = '';
    btnChange.style.display = 'none';
    btnChange.disabled = true;
    
    if (!state.changeUsed) {
      btnChange.innerHTML = '🔄 DEĞİŞTİR (1)';
      btnChange.title = 'Önce soru gönderin';
    } else {
      btnChange.innerHTML = '🔄 DEĞİŞTİR (0)';
      btnChange.title = 'Değiştirme hakkınız doldu';
    }
  }
}

// Toggle Admin Panel
function toggleAdminPanel() {
  adminModal.classList.toggle('visible');
  adminOverlay.classList.toggle('visible');
}

window.addEventListener('keydown', (e) => {
  if (e.key === 'F2') {
    e.preventDefault();
    toggleAdminPanel();
  }
});
adminOverlay.addEventListener('click', toggleAdminPanel);
btnCloseAdmin.addEventListener('click', toggleAdminPanel);
document.getElementById('btn-open-admin').addEventListener('click', toggleAdminPanel);
btnRestartGame.addEventListener('click', resetGame);

// Update UI
function updateUI() {
  displayScore.innerText = state.score;
  if (state.isTestMode) {
    displaySpins.innerHTML = `<span style="font-size: 1.2rem; color: #10b981; font-weight: bold; line-height: 1.2; text-align: center; display: block;">TEST MODU<br>AÇIK</span>`;
  } else {
    displaySpins.innerText = state.spins;
  }
  inputScore.value = state.score;
  inputSpins.value = state.spins;

  if (selectCategory) {
    selectCategory.disabled = (state.boardState !== 'idle');
  }

  overlayBankrupt.classList.remove('visible');
  overlayPass.classList.remove('visible');
  overlayGameover.classList.remove('visible');

  if (state.boardState === 'idle') {
    questionPanel.classList.remove('visible');
    optionsPanel.style.display = 'none';
    if (logoText) logoText.style.opacity = '0.3';

    if (controlBar) controlBar.style.display = 'flex';
    if (quickBankruptBtn) quickBankruptBtn.style.display = 'inline-flex';
    if (quickPassBtn) quickPassBtn.style.display = 'inline-flex';
    if (quickClearBtn) quickClearBtn.style.display = 'none';
    const pointsContainer = document.getElementById('points-container');
    if (pointsContainer) pointsContainer.style.display = 'flex';
  }
  else if (state.boardState === 'question') {
    if (logoText) logoText.style.opacity = '0';
    displayQuestion.innerText = state.currentQuestion;

    if (state.currentOptions) {
      ['A', 'B', 'C', 'D'].forEach(opt => {
        textSpans[opt].innerText = state.currentOptions[opt];
      });
      optionsPanel.style.display = 'grid';
    }

    Object.values(optBtns).forEach(btn => {
      btn.className = 'option-btn';
    });
    questionPanel.classList.add('visible');

    quickBankruptBtn.style.display = 'none';
    quickPassBtn.style.display = 'none';
    quickClearBtn.style.display = 'none';
    const pointsContainer = document.getElementById('points-container');
    if (pointsContainer) pointsContainer.style.display = 'none';
  }
  else if (state.boardState === 'answered') {
    quickBankruptBtn.style.display = 'none';
    quickPassBtn.style.display = 'none';
    quickClearBtn.style.display = 'inline-flex'; // Allow clearing
  }
  else if (state.boardState === 'answer') {
    Object.values(optBtns).forEach(btn => btn.classList.add('disabled'));
    if (state.currentCorrect) {
      optBtns[state.currentCorrect].classList.add('correct');
    }
  }
  else if (state.boardState === 'bankrupt') {
    overlayBankrupt.classList.add('visible');
  }
  else if (state.boardState === 'pass') {
    overlayPass.classList.add('visible');
  }
  else if (state.boardState === 'gameover') {
    overlayGameover.classList.add('visible');
    finalScore.innerText = state.score;
    
    const awardMessage = document.getElementById('award-message');
    if (awardMessage) {
      awardMessage.style.display = 'block';
      if (state.score >= 1000) {
        awardMessage.innerText = '1000 puanı aştınız! Ödül almaya hak kazandınız! 🎁';
        awardMessage.style.color = '#10b981'; // yeşil
      } else {
        awardMessage.innerText = 'Maalesef ödül almaya hak kazanamadınız. 😔';
        awardMessage.style.color = '#ef4444'; // kırmızı
      }
    }

    if (controlBar) controlBar.style.display = 'none';
  }

  updateSendChangeButtons();
}

// Option Click Logic
['A', 'B', 'C', 'D'].forEach(opt => {
  optBtns[opt].addEventListener('click', () => {
    if (state.boardState !== 'question') return;

    Object.values(optBtns).forEach(btn => btn.classList.add('disabled'));

    if (opt === state.currentCorrect) {
      // Correct
      optBtns[opt].classList.add('correct');
      if (!state.isTestQuestion) {
        state.score += state.currentQuestionPoints;
        if (state.spins > 0) state.spins--;
      }
      state.boardState = 'answered';
      updateUI();
      if (!state.isTestQuestion) createConfetti();

      setTimeout(checkGameOver, 1500);
    } else {
      // Wrong
      optBtns[opt].classList.add('wrong');
      if (!state.isTestQuestion) {
        if (state.spins > 0) state.spins--;
      }
      state.boardState = 'answered';
      updateUI();

      setTimeout(() => {
        optBtns[state.currentCorrect].classList.add('blink');
        setTimeout(checkGameOver, 1500); // Check game over after showing correct answer
      }, 1500);
    }
  });
});

// Admin & Quick Controls Logic
function clearBoard() {
  state.currentQuestion = null;
  state.currentOptions = null;
  state.currentCorrect = null;
  state.currentQuestionPoints = 0;
  state.boardState = 'idle';
  state.questionSent = false;
  state.currentCategory = null;
  state.isTestQuestion = false;

  previewQuestion.innerText = "Henüz soru gönderilmedi.";
  previewAnswer.innerText = "";

  if (!state.isTestMode && state.spins <= 0) {
    state.boardState = 'gameover';
  }
  updateSendChangeButtons();
  updateUI();
}

function triggerBankrupt() {
  if (state.boardState !== 'idle' || state.isTestMode) return;
  
  state.score = 0;
  state.boardState = 'bankrupt';
  updateUI();

  setTimeout(() => {
    if (state.boardState === 'bankrupt') {
      state.boardState = 'idle';
      updateUI();
      checkGameOver();
    }
  }, 1500);
}

function triggerPass() {
  if (state.boardState !== 'idle' || state.isTestMode) return;
  
  if (state.spins > 0) state.spins--;
  state.boardState = 'pass';
  updateUI();

  setTimeout(() => {
    if (state.boardState === 'pass') {
      state.boardState = 'idle';
      updateUI();
      checkGameOver();
    }
  }, 1500);
}

btnBankrupt.addEventListener('click', triggerBankrupt);
quickBankruptBtn.addEventListener('click', triggerBankrupt);

btnPass.addEventListener('click', triggerPass);
quickPassBtn.addEventListener('click', triggerPass);

quickClearBtn.addEventListener('click', clearBoard);
btnClearBoard.addEventListener('click', clearBoard);


btnIncSpins.addEventListener('click', () => {
  if (state.spins < 10) { state.spins++; updateUI(); }
});
btnDecSpins.addEventListener('click', () => {
  if (state.spins > 0) { state.spins--; updateUI(); }
});
inputSpins.addEventListener('change', (e) => {
  state.spins = parseInt(e.target.value) || 0; updateUI();
});

btnUpdateScore.addEventListener('click', () => {
  state.score = parseInt(inputScore.value) || 0; updateUI();
});

btnResetGame.addEventListener('click', () => {
  if (confirm('Oyunu sıfırlamak istediğinize emin misiniz?')) {
    resetGame();
  }
});

btnAddPoints.addEventListener('click', () => {
  const points = parseInt(inputWheelPoints.value);
  if (!isNaN(points)) {
    state.score += points;
    if (state.spins > 0) state.spins--;
    inputWheelPoints.value = '';
    updateUI();
    checkGameOver();
  } else {
    const pointsWarning = document.getElementById('points-warning');
    if (pointsWarning) {
      pointsWarning.innerText = 'Lütfen geçerli bir puan girin!';
      pointsWarning.classList.add('show');
    }
  }
});

selectCategory.addEventListener('change', () => {
  const categoryWarning = document.getElementById('category-warning');
  if (categoryWarning) categoryWarning.classList.remove('show');
});

inputWheelPoints.addEventListener('input', () => {
  const pointsWarning = document.getElementById('points-warning');
  if (pointsWarning) pointsWarning.classList.remove('show');
});

function sendQuestion(category, isTest = false) {
  const pool = questionPool[category];

  if (!pool || pool.length === 0) {
    const categoryWarning = document.getElementById('category-warning');
    if (categoryWarning) {
      categoryWarning.innerText = 'Bu alanda hiç soru kalmadı!';
      categoryWarning.classList.add('show');
    }
    return false;
  }

  const randomIndex = Math.floor(Math.random() * pool.length);
  const randomQ = pool[randomIndex];

  pool.splice(randomIndex, 1);

  if (!state.playedCategories.includes(category)) {
    state.playedCategories.push(category);
  }

  if (isCategoryLocked && selectCategory.selectedIndex !== -1) {
    selectCategory.options[selectCategory.selectedIndex].disabled = true;
    selectCategory.value = "";
  }

  const points = isTest ? 0 : (parseInt(inputWheelPoints.value) || 0);

  state.currentQuestion = randomQ.q;
  state.currentOptions = randomQ.options;
  state.currentCorrect = randomQ.correct;
  state.currentQuestionPoints = points;
  state.currentCategory = category;
  state.isTestQuestion = isTest;
  state.boardState = 'question';

  const previewText = isTest ? `${state.currentQuestion} (TEST SORUSU)` : `${state.currentQuestion} (${points} Puan)`;
  previewQuestion.innerText = previewText;
  previewAnswer.innerText = `Doğru Cevap: ${randomQ.correct}) ${randomQ.options[randomQ.correct]}`;

  return true;
}

btnSendQuestion.addEventListener('click', () => {
  console.log('Send Question clicked. questionSent:', state.questionSent);
  if (state.questionSent) {
    console.warn('Question already sent. Please clear board first.');
    return;
  }

  const category = selectCategory.value;
  console.log('Selected category:', category);
  
  if (!state.isTestMode) {
    const pointsStr = inputWheelPoints.value;
    if (!pointsStr || pointsStr.trim() === '') {
      const pointsWarning = document.getElementById('points-warning');
      if (pointsWarning) {
        pointsWarning.innerText = 'Puan Girin!';
        pointsWarning.classList.add('show');
      }
      return;
    }
  }

  if (!category) {
    const categoryWarning = document.getElementById('category-warning');
    if (categoryWarning) {
      categoryWarning.innerText = 'Kategori Seçin!';
      categoryWarning.classList.add('show');
    }
    return;
  }

  const success = sendQuestion(category, state.isTestMode);
  if (success) {
    state.questionSent = true;
    if (!state.isTestMode) {
      inputWheelPoints.value = '';
    }
    updateSendChangeButtons();
    updateUI();
    console.log('Question successfully sent.');
  } else {
    console.error('Failed to send question.');
  }
});

const btnTestQuestion = document.getElementById('btn-test-question');
if (btnTestQuestion) {
  btnTestQuestion.addEventListener('click', () => {
    state.isTestMode = !state.isTestMode;
    if (state.isTestMode) {
      btnTestQuestion.innerText = 'Test Modu: AÇIK';
      btnTestQuestion.className = 'btn btn-success';
      btnTestQuestion.style.width = '100%';
    } else {
      btnTestQuestion.innerText = 'Test Modu: KAPALI';
      btnTestQuestion.className = 'btn btn-primary';
      btnTestQuestion.style.width = '100%';
    }
    updateUI();
  });
}


// Soru Değiştir butonu (oyun başına 1 kez)
const btnChangeQuestion = document.getElementById('btn-change-question');
if (btnChangeQuestion) {
  btnChangeQuestion.addEventListener('click', () => {
    // Hak yoksa, soru gönderilmemişse veya soru şu an "cevaplanmış" vb durumlardaysa çalışma
    if (state.changeUsed || !state.questionSent || state.boardState !== 'question') return;

    // Kategori kilitliyse select kutusu boşalmış olabilir, bu yüzden hafızadaki kategoriyi kullan
    const category = state.currentCategory;

    if (!category) {
      const categoryWarning = document.getElementById('category-warning');
      if (categoryWarning) categoryWarning.classList.add('show');
      return;
    }

    const success = sendQuestion(category, state.isTestMode);
    if (success) {
      state.changeUsed = true; // Hak kullanıldı
      // questionSent true kalmaya devam eder (hâlâ soru ekranda)
      updateSendChangeButtons();
      updateUI();
    }
  });
}

btnShowAnswer.addEventListener('click', () => {
  if (state.currentQuestion) {
    state.boardState = 'answer';
    updateUI();
  }
});

const btnToggleCategoryLock = document.getElementById('btn-toggle-category-lock');
if (btnToggleCategoryLock) {
  btnToggleCategoryLock.addEventListener('click', () => {
    isCategoryLocked = !isCategoryLocked;
    if (isCategoryLocked) {
      btnToggleCategoryLock.innerText = 'TEKRAR SEÇİM: KAPALI';
      btnToggleCategoryLock.className = 'btn btn-secondary';
      
      // Oynanmış kategorileri disable et
      let needsReset = false;
      for (let i = 0; i < selectCategory.options.length; i++) {
        const opt = selectCategory.options[i];
        if (opt.value !== '' && state.playedCategories.includes(opt.value)) {
          opt.disabled = true;
          if (selectCategory.value === opt.value) {
            needsReset = true;
          }
        }
      }
      if (needsReset) selectCategory.value = '';
    } else {
      btnToggleCategoryLock.innerText = 'TEKRAR SEÇİM: AÇIK';
      btnToggleCategoryLock.className = 'btn btn-success';
      // Re-enable all locked categories so they can be selected again
      for (let i = 0; i < selectCategory.options.length; i++) {
        if (selectCategory.options[i].value !== '') {
          selectCategory.options[i].disabled = false;
        }
      }
    }
  });
}

// Theme Logic
const savedTheme = localStorage.getItem('carkTheme') || 'light';
const themes = ['dark-theme', 'ocean-theme', 'sunset-theme', 'orange-theme', 'tomato-theme', 'ultra-dark-theme'];

function applyTheme(themeName) {
  themes.forEach(t => document.body.classList.remove(t));
  if (themeName !== 'light') {
    document.body.classList.add(`${themeName}-theme`);
    if (themeName === 'ultra-dark') {
      document.body.classList.add('dark-theme'); // Koyu temanın arayüz ayarlarını miras al
    }
  }
}

if (selectTheme) {
  selectTheme.value = savedTheme;
  applyTheme(savedTheme);
  
  selectTheme.addEventListener('change', (e) => {
    const theme = e.target.value;
    applyTheme(theme);
    localStorage.setItem('carkTheme', theme);
  });
}

// Init
updateSendChangeButtons();
updateUI();

// --- Sakura Rain Effect ---
function startSakuraRain() {
  const canvas = document.createElement('canvas');
  canvas.id = 'sakura-canvas';
  canvas.style.position = 'fixed';
  canvas.style.top = '0';
  canvas.style.left = '0';
  canvas.style.width = '100vw';
  canvas.style.height = '100vh';
  canvas.style.zIndex = '-2';
  canvas.style.pointerEvents = 'none';
  document.body.prepend(canvas);

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  });

  const petals = [];
  const numPetals = 40;

  for (let i = 0; i < numPetals; i++) {
    petals.push({
      x: Math.random() * width,
      y: Math.random() * height - height,
      size: Math.random() * 8 + 8,
      speedY: Math.random() * 1.5 + 1,
      speedX: Math.random() * 2 - 1,
      angle: Math.random() * 360,
      spin: Math.random() * 0.1 - 0.05,
      sway: Math.random() * 0.05
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < numPetals; i++) {
      const p = petals[i];

      p.y += p.speedY;
      p.x += p.speedX + Math.sin(p.angle) * 1.5;
      p.angle += p.sway;
      p.spin += 0.02;

      if (p.y > height) {
        p.y = -p.size;
        p.x = Math.random() * width;
      }

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.spin);

      ctx.beginPath();
      const grad = ctx.createLinearGradient(0, 0, p.size, p.size);
      grad.addColorStop(0, 'rgba(255, 183, 197, 0.9)');
      grad.addColorStop(1, 'rgba(255, 120, 150, 0.6)');
      ctx.fillStyle = grad;
      ctx.moveTo(0, 0);
      ctx.bezierCurveTo(p.size / 2, -p.size / 2, p.size, p.size / 3, 0, p.size);
      ctx.bezierCurveTo(-p.size, p.size / 3, -p.size / 2, -p.size / 2, 0, 0);
      ctx.fill();

      ctx.restore();
    }
    requestAnimationFrame(draw);
  }
  draw();
}
startSakuraRain();
