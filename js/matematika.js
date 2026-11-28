(() => {
  'use strict';
  const config = { easy: { seconds: 60, max: 10, ops: ['+','-'] }, medium: { seconds: 75, max: 30, ops: ['+','-','×'] }, hard: { seconds: 90, max: 99, ops: ['+','-','×','÷'] } };
  const $ = (id) => document.getElementById(id);
  const elements = { difficulty: $('difficulty'), score: $('score'), lives: $('lives'), time: $('time'), progress: $('progress'), message: $('message'), question: $('question'), label: $('question-label'), form: $('answer-form'), answer: $('answer'), restart: $('restart'), overlay: $('result-overlay'), title: $('result-title'), resultText: $('result-text'), final: $('final-score'), emoji: $('result-emoji'), again: $('play-again') };
  let score = 0, lives = 3, seconds = 60, questionNumber = 0, solution = 0, timer = null, active = false;

  function makeQuestion() {
    const level = config[elements.difficulty.value];
    let a = Math.floor(Math.random() * level.max) + 1;
    let b = Math.floor(Math.random() * level.max) + 1;
    const op = level.ops[Math.floor(Math.random() * level.ops.length)];
    if (op === '-') { if (b > a) [a, b] = [b, a]; solution = a - b; }
    else if (op === '×') { a = Math.ceil(Math.random() * (elements.difficulty.value === 'hard' ? 12 : 10)); b = Math.ceil(Math.random() * (elements.difficulty.value === 'hard' ? 12 : 10)); solution = a * b; }
    else if (op === '÷') { b = Math.ceil(Math.random() * 12); solution = Math.ceil(Math.random() * 12); a = b * solution; }
    else solution = a + b;
    elements.question.innerHTML = `${a} <span class="operator">${op}</span> ${b} = ?`;
    questionNumber += 1;
    elements.label.textContent = `Soal ${questionNumber}`;
    elements.answer.value = '';
    elements.answer.focus({ preventScroll: true });
  }

  function setMessage(text, kind = '') { elements.message.textContent = text; elements.message.className = `game-message${kind ? ` ${kind}` : ''}`; }
  function finish(reason) {
    if (!active) return;
    active = false; clearInterval(timer);
    const won = reason === 'time' && lives > 0;
    const newRecord = window.RuangMain.saveHighScore('matematika', score);
    elements.emoji.textContent = won ? '🏆' : '💪';
    elements.title.textContent = won ? 'Waktunya habis!' : 'Coba lagi, ya!';
    elements.resultText.textContent = `${won ? 'Kamu berhasil menyelesaikan tantangan.' : 'Latihan membuatmu makin hebat!'}${newRecord ? ' Rekor baru!' : ''}`;
    elements.final.textContent = `${score} poin`;
    elements.overlay.hidden = false;
    if (won) window.RuangMain.sounds.win();
  }

  function start() {
    clearInterval(timer); elements.overlay.hidden = true;
    score = 0; lives = 3; questionNumber = 0; active = true;
    seconds = config[elements.difficulty.value].seconds;
    elements.score.textContent = score; elements.lives.textContent = lives; elements.time.textContent = seconds;
    elements.progress.style.width = '100%'; setMessage('Semangat! Kamu pasti bisa!'); makeQuestion();
    timer = setInterval(() => {
      seconds -= 1; elements.time.textContent = seconds;
      elements.progress.style.width = `${Math.max(0, seconds / config[elements.difficulty.value].seconds * 100)}%`;
      if (seconds <= 0) finish('time');
    }, 1000);
  }

  elements.form.addEventListener('submit', (event) => {
    event.preventDefault(); if (!active || elements.answer.value === '') return;
    if (Number(elements.answer.value) === solution) {
      score += elements.difficulty.value === 'hard' ? 15 : elements.difficulty.value === 'medium' ? 10 : 5;
      elements.score.textContent = score; setMessage('Benar! Hebat sekali! ✨', 'good'); window.RuangMain.sounds.win(); makeQuestion();
    } else {
      lives -= 1; elements.lives.textContent = lives; setMessage('Belum tepat, coba soal berikutnya!', 'bad'); window.RuangMain.sounds.wrong(); makeQuestion();
      if (lives <= 0) finish('lives');
    }
  });
  elements.restart.addEventListener('click', start);
  elements.again.addEventListener('click', start);
  elements.difficulty.addEventListener('change', start);
  start();
})();
