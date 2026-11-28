(() => {
  'use strict';
  const bank = {
    easy: [{ word:'APEL', emoji:'🍎' },{ word:'BOLA', emoji:'⚽' },{ word:'KUPU', emoji:'🦋' },{ word:'SAPI', emoji:'🐄' },{ word:'IKAN', emoji:'🐟' },{ word:'ROTI', emoji:'🍞' },{ word:'KACA', emoji:'🪞' },{ word:'TOPI', emoji:'🧢' },{ word:'KUCING', emoji:'🐱' },{ word:'PISANG', emoji:'🍌' }],
    medium: [{ word:'KELINCI', emoji:'🐰' },{ word:'MATAHARI', emoji:'☀️' },{ word:'SEPEDA', emoji:'🚲' },{ word:'PELANGI', emoji:'🌈' },{ word:'JERUK', emoji:'🍊' },{ word:'PESAWAT', emoji:'✈️' },{ word:'BINTANG', emoji:'⭐' },{ word:'PENGUIN', emoji:'🐧' },{ word:'KAMERA', emoji:'📷' },{ word:'KOMPUTER', emoji:'💻' }],
    hard: [{ word:'KATAKUNCI', emoji:'🐸' },{ word:'PERPUSTAKAAN', emoji:'📚' },{ word:'KUPU-KUPU', emoji:'🦋' },{ word:'KEBUNBINATANG', emoji:'🦁' },{ word:'ASTRONAUT', emoji:'👨‍🚀' },{ word:'KENDARAAN', emoji:'🚗' },{ word:'KERETAAPI', emoji:'🚂' },{ word:'PERSAHABATAN', emoji:'🤝' },{ word:'KELELAWAR', emoji:'🦇' },{ word:'TELEVISI', emoji:'📺' }]
  };
  const settings = { easy: { seconds: 90, points: 10 }, medium: { seconds: 75, points: 15 }, hard: { seconds: 60, points: 20 } };
  const $ = (id) => document.getElementById(id);
  const el = { difficulty:$('difficulty'), score:$('score'), lives:$('lives'), time:$('time'), progress:$('progress'), message:$('message'), emoji:$('emoji'), scramble:$('scramble'), form:$('answer-form'), answer:$('answer'), hint:$('hint'), restart:$('restart'), overlay:$('result-overlay'), title:$('result-title'), resultText:$('result-text'), final:$('final-score'), resultEmoji:$('result-emoji'), again:$('play-again') };
  let score=0, lives=3, seconds=90, timer=null, active=false, current=null, used=[], hintUsed=false;
  const pool = () => bank[el.difficulty.value];
  function chooseWord() {
    let available = pool().filter((item) => !used.includes(item.word));
    if (!available.length) { used=[]; available=pool(); }
    current=available[Math.floor(Math.random()*available.length)]; used.push(current.word);
    el.emoji.textContent=current.emoji;
    const letters=current.word.replace(/-/g,'').split('');
    for (let i=letters.length-1;i>0;i-=1) { const j=Math.floor(Math.random()*(i+1)); [letters[i],letters[j]]=[letters[j],letters[i]]; }
    el.scramble.replaceChildren(...letters.map((letter,index)=>{const span=document.createElement('span');span.className='scramble-letter';span.textContent=letter;span.style.setProperty('--tilt',`${(index%2?1:-1)*3}deg`);return span;}));
    el.answer.value=''; el.answer.focus({preventScroll:true}); hintUsed=false;
  }
  function message(text,kind=''){el.message.textContent=text;el.message.className=`game-message${kind?` ${kind}`:''}`;}
  function end(reason){if(!active)return;active=false;clearInterval(timer);const won=reason==='time'&&lives>0;const record=window.RuangMain.saveHighScore('tebak-kata',score);el.resultEmoji.textContent=won?'🏆':'💪';el.title.textContent=won?'Waktunya habis!':'Kamu hebat sudah mencoba!';el.resultText.textContent=`${won?'Kata-katamu luar biasa!':'Terus berlatih, ya!'}${record?' Rekor baru!':''}`;el.final.textContent=`${score} poin`;el.overlay.hidden=false;if(won)window.RuangMain.sounds.win();}
  function start(){clearInterval(timer);el.overlay.hidden=true;score=0;lives=3;used=[];active=true;seconds=settings[el.difficulty.value].seconds;el.score.textContent=score;el.lives.textContent=lives;el.time.textContent=seconds;el.progress.style.width='100%';message('Lihat emoji dan susun hurufnya!');chooseWord();timer=setInterval(()=>{seconds-=1;el.time.textContent=seconds;el.progress.style.width=`${Math.max(0,seconds/settings[el.difficulty.value].seconds*100)}%`;if(seconds<=0)end('time');},1000);}
  el.form.addEventListener('submit',(event)=>{event.preventDefault();if(!active||!el.answer.value.trim())return;const guess=el.answer.value.trim().toLocaleUpperCase('id-ID').replace(/\s+/g,'');const answer=current.word.replace(/-/g,'');if(guess===answer){score+=settings[el.difficulty.value].points+(hintUsed?0:5);el.score.textContent=score;message('Tebakanmu benar! Keren! ✨','good');window.RuangMain.sounds.win();chooseWord();}else{lives-=1;el.lives.textContent=lives;message('Belum cocok. Coba susun lagi, ya!','bad');window.RuangMain.sounds.wrong();chooseWord();if(lives<=0)end('lives');}});
  el.hint.addEventListener('click',()=>{if(!active||hintUsed)return;hintUsed=true;const clean=current.word.replace(/-/g,'');message(`Petunjuk: huruf pertama adalah “${clean[0]}” dan ada ${clean.length} huruf.`);});
  el.restart.addEventListener('click',start);el.again.addEventListener('click',start);el.difficulty.addEventListener('change',start);start();
})();
