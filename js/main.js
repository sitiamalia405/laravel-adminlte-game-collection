(() => {
  'use strict';
  const STORAGE_PREFIX = 'ruangmain:';
  const SOUND_KEY = `${STORAGE_PREFIX}sound-muted`;
  let audioContext;
  let muted = localStorage.getItem(SOUND_KEY) === 'true';

  function updateSoundButtons() {
    document.querySelectorAll('[data-sound-toggle]').forEach((button) => {
      button.setAttribute('aria-pressed', String(!muted));
      button.setAttribute('aria-label', muted ? 'Nyalakan suara' : 'Matikan suara');
      const label = button.querySelector('span');
      button.innerHTML = `${muted ? '🔇' : '🔊'}${label ? ` <span>${muted ? 'Suara mati' : 'Suara nyala'}</span>` : ''}`;
    });
  }

  function tone(frequency, duration, waveform = 'sine', volume = 0.075, delay = 0) {
    if (muted) return;
    try {
      const AudioContextClass = window.AudioContext || window.webkitAudioContext;
      if (!AudioContextClass) return;
      audioContext ||= new AudioContextClass();
      if (audioContext.state === 'suspended') audioContext.resume();
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const start = audioContext.currentTime + delay;
      oscillator.type = waveform;
      oscillator.frequency.setValueAtTime(frequency, start);
      gain.gain.setValueAtTime(volume, start);
      gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.start(start);
      oscillator.stop(start + duration);
    } catch (error) {
      // Audio is an enhancement; gameplay continues if the browser blocks it.
    }
  }

  const sounds = {
    click: () => tone(520, 0.07, 'sine', 0.045),
    win: () => { tone(523, 0.13, 'sine', 0.07); tone(659, 0.13, 'sine', 0.07, 0.12); tone(784, 0.22, 'sine', 0.07, 0.24); },
    wrong: () => { tone(240, 0.12, 'triangle', 0.055); tone(185, 0.16, 'triangle', 0.05, 0.1); }
  };

  function getHighScore(gameId) {
    return Number(localStorage.getItem(`${STORAGE_PREFIX}highscore-${gameId}`) || 0);
  }

  function saveHighScore(gameId, score) {
    const current = getHighScore(gameId);
    if (score > current) localStorage.setItem(`${STORAGE_PREFIX}highscore-${gameId}`, String(score));
    document.querySelectorAll(`[data-high-score="${gameId}"]`).forEach((node) => {
      node.textContent = String(getHighScore(gameId));
    });
    return score > current;
  }

  function refreshLobbyScores() {
    document.querySelectorAll('[data-high-score]').forEach((node) => {
      node.textContent = String(getHighScore(node.dataset.highScore));
    });
  }

  document.addEventListener('click', (event) => {
    if (event.target.closest('[data-sound-toggle]')) {
      muted = !muted;
      localStorage.setItem(SOUND_KEY, String(muted));
      updateSoundButtons();
      if (!muted) sounds.click();
      return;
    }
    if (event.target.closest('button, .button')) sounds.click();
  });
  document.addEventListener('DOMContentLoaded', () => {
    updateSoundButtons();
    refreshLobbyScores();
  });

  window.RuangMain = { sounds, getHighScore, saveHighScore, get muted() { return muted; } };
})();
