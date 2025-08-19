// استيراد البيانات
let terms = {};
let scenes = {};

fetch('data/terms.json')
  .then(response => response.json())
  .then(data => terms = data);

fetch('data/scenes.json')
  .then(response => response.json())
  .then(data => scenes = data);

// العناصر DOM
const storyText = document.getElementById('storyText');
const choicesContainer = document.getElementById('choicesContainer');
const startBtn = document.getElementById('startBtn');

// توليد نص ديناميكي
function generateText(template) {
  return template
    .replace(/\[فرد\]/g, () => randomItem(terms.أفراد))
    .replace(/\[مكان\]/g, () => randomItem(terms.أماكن))
    .replace(/\[موقف\]/g, () => randomItem(terms.مواقف))
    .replace(/\[مشاعر\]/g, () => randomItem(terms.مشاعر))
    .replace(/\[حدث\]/g, () => randomItem(terms.أحداث));
}

// اختيار عشوائي
function randomItem(array) {
  return array[Math.floor(Math.random() * array.length)];
}

// بدء القصة
function startStory() {
  startBtn.style.display = 'none';
  loadScene('start');
}

// تحميل مشهد
function loadScene(sceneId) {
  const scene = scenes[sceneId];
  
  if (!scene) return;
  
  // توليد النص
  storyText.innerHTML = generateText(scene.text);
  
  // مسح الخيارات السابقة
  choicesContainer.innerHTML = '';
  
  // إضافة الخيارات الجديدة
  if (scene.choices) {
    scene.choices.forEach(choice => {
      const button = document.createElement('button');
      button.className = 'choice-btn';
      button.textContent = choice.text;
      button.onclick = () => loadScene(choice.next);
      choicesContainer.appendChild(button);
    });
  } else {
    // نهاية القصة
    const restartBtn = document.createElement('button');
    restartBtn.className = 'choice-btn';
    restartBtn.textContent = 'ابدأ قصة جديدة';
    restartBtn.onclick = () => {
      choicesContainer.innerHTML = '';
      startStory();
    };
    choicesContainer.appendChild(restartBtn);
  }
}