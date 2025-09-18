// Vocabulary with emoji and English words
const lessons = {
  beginner: [
    {en:"Water",    emoji:"💧"},
    {en:"Sun",      emoji:"☀️"},
    {en:"Moon",     emoji:"🌙"},
    {en:"Book",     emoji:"📚"},
    {en:"Car",      emoji:"🚗"},
    {en:"House",    emoji:"🏠"},
    {en:"Tree",     emoji:"🌳"},
    {en:"Flower",   emoji:"🌸"},
    {en:"Dog",      emoji:"🐶"},
    {en:"Cat",      emoji:"🐱"},
    {en:"Bird",     emoji:"🐦"},
    {en:"Fish",     emoji:"🐟"},
    {en:"Apple",    emoji:"🍎"},
    {en:"Banana",   emoji:"🍌"},
    {en:"Orange",   emoji:"🍊"},
    {en:"Bread",    emoji:"🍞"},
    {en:"Milk",     emoji:"🥛"},
    {en:"Coffee",   emoji:"☕"},
    {en:"Tea",      emoji:"🍵"},
    {en:"School",   emoji:"🏫"},
    {en:"Teacher",  emoji:"👩‍🏫"},
    {en:"Student",  emoji:"👨‍🎓"},
    {en:"Phone",    emoji:"📱"},
    {en:"Computer", emoji:"💻"},
    {en:"Music",    emoji:"🎵"},
    {en:"Movie",    emoji:"🎬"},
    {en:"Game",     emoji:"🎮"},
    {en:"Happy",    emoji:"😊"},
    {en:"Sad",      emoji:"😢"},
    {en:"Fast",     emoji:"⚡"},
    {en:"Slow",     emoji:"🐢"},
    {en:"Big",      emoji:"🗻"},
    {en:"Small",    emoji:"🐞"},
    {en:"Hot",      emoji:"🔥"},
    {en:"Cold",     emoji:"❄️"},
    {en:"Morning",  emoji:"🌅"},
    {en:"Night",    emoji:"🌃"},
    {en:"City",     emoji:"🏙️"},
    {en:"Market",   emoji:"🛍️"},
    {en:"Money",    emoji:"💰"},
    {en:"Friend",   emoji:"🤝"},
    {en:"Family",   emoji:"👨‍👩‍👧‍👦"},
    {en:"Love",     emoji:"❤️"},
    {en:"Work",     emoji:"💼"},
    {en:"Run",      emoji:"🏃"},
    {en:"Walk",     emoji:"🚶"},
    {en:"Eat",      emoji:"🍽️"},
    {en:"Drink",    emoji:"🥤"},
    {en:"Read",     emoji:"📖"},
    {en:"Write",    emoji:"✍️"}
  ],
  intermediate: [
    {en:"Opportunity", emoji:"🚪"},
    {en:"Environment", emoji:"🌍"},
    {en:"Achievement", emoji:"🏆"}
  ],
  advanced: [
    {en:"Phenomenon",  emoji:"✨"},
    {en:"Consequence", emoji:"⚖️"}
  ]
};

let user = {}, currentLevel = 'beginner', currentIndex = 0;

const loginSection  = document.getElementById('login-section');
const levelSection  = document.getElementById('level-section');
const lessonSection = document.getElementById('lesson-section');
const progressEl    = document.getElementById('progress');
const wordDiv       = document.getElementById('word');
const optionsDiv    = document.getElementById('quiz-options');

document.getElementById('start-btn').onclick = () => {
  const name = document.getElementById('username').value.trim();
  if(!name) return alert('Please enter your name.');
  user.name = name;
  user.progress = JSON.parse(localStorage.getItem('progress_'+name)) || {};
  loginSection.classList.add('hidden');
  levelSection.classList.remove('hidden');
  updateProgress();
};

function updateProgress(){
  const prog = user.progress[currentLevel] || 0;
  progressEl.textContent = `Progress: ${prog}/${lessons[currentLevel].length}`;
}

document.getElementById('start-level').onclick = () => {
  currentLevel = document.getElementById('level-select').value;
  currentIndex = user.progress[currentLevel] || 0;
  levelSection.classList.add('hidden');
  lessonSection.classList.remove('hidden');
  showWord();
};

function showWord(){
  const wordObj = lessons[currentLevel][currentIndex % lessons[currentLevel].length];
  document.getElementById('lesson-title').textContent = `Level: ${currentLevel}`;
  wordDiv.textContent = wordObj.emoji;

  // generate 4 options, one correct
  optionsDiv.innerHTML = '';
  const all = lessons[currentLevel];
  const wrongs = all.filter(w => w.en !== wordObj.en)
                    .sort(() => Math.random() - 0.5)
                    .slice(0,3);
  const options = [...wrongs, wordObj].sort(() => Math.random() - 0.5);

  options.forEach(opt => {
    const btn = document.createElement('div');
    btn.className = 'quiz-option';
    btn.textContent = opt.en;
    btn.onclick = () => {
      if(opt.en === wordObj.en){
        alert('✔️ Correct!');
        nextWord();
      } else {
        alert('❌ Try again.');
      }
    };
    optionsDiv.appendChild(btn);
  });
}

function nextWord(){
  currentIndex++;
  user.progress[currentLevel] = Math.min(currentIndex, lessons[currentLevel].length);
  localStorage.setItem('progress_'+user.name, JSON.stringify(user.progress));
  updateProgress();
  showWord();
}

document.getElementById('next-word').onclick = nextWord;