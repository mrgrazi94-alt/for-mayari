// ==========================================
// معلومات مياري وتاريخ بدايتكم:
const HER_NAME = "مياري ❤️";
const START_DATE = "2026-10-02T00:00:00";
// ==========================================

document.getElementById("her-name").textContent = HER_NAME;

// فتح صندوق الهدية
const giftBox = document.getElementById("gift-box");
const introSection = document.getElementById("intro-section");
const mainContent = document.getElementById("main-content");

giftBox.addEventListener("click", () => {
  giftBox.classList.add("open");
  burstHearts();
  setTimeout(() => {
    introSection.style.display = "none";
    mainContent.classList.remove("hidden");
  }, 800);
});

// عداد أيام الحب
function updateCounter() {
  const start = new Date(START_DATE).getTime();
  const now = new Date().getTime();
  const diff = now - start;

  if (diff > 0) {
    document.getElementById("days").textContent = Math.floor(diff / (1000 * 60 * 60 * 24));
    document.getElementById("hours").textContent = Math.floor((diff / (1000 * 60 * 60)) % 24);
    document.getElementById("minutes").textContent = Math.floor((diff / 1000 / 60) % 60);
    document.getElementById("seconds").textContent = Math.floor((diff / 1000) % 60);
  }
}
setInterval(updateCounter, 1000);
updateCounter();

// المفاجأة الأخيرة
document.getElementById("surprise-btn").addEventListener("click", function () {
  this.style.display = "none";
  const finalMsg = document.getElementById("final-msg");
  finalMsg.textContent = "أحبج يا مياري اليوم، وباجر، ولآخر العمر ❤️";
  finalMsg.classList.remove("hidden");
  burstHearts();
});

// توليد قلوب متساقطة
function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");
  heart.innerHTML = ["❤️", "💖", "🌸", "✨"][Math.floor(Math.random() * 4)];
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 3 + 3 + "s";
  document.getElementById("hearts-container").appendChild(heart);
  setTimeout(() => heart.remove(), 6000);
}
setInterval(createHeart, 500);

function burstHearts() {
  for (let i = 0; i < 25; i++) {
    setTimeout(createHeart, i * 60);
  }
}

// موسيقى بيانو هادئة مدمجة
let audioCtx, isPlaying = false, musicInterval;
const musicBtn = document.getElementById("music-btn");

musicBtn.addEventListener("click", () => {
  if (!isPlaying) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = [261.63, 329.63, 392.00, 493.88, 523.25, 493.88, 392.00, 329.63];
    let step = 0;
    musicInterval = setInterval(() => {
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = notes[step % notes.length];
      gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 1.2);
      step++;
    }, 650);
    isPlaying = true;
    musicBtn.textContent = "⏸️ إيقاف الموسيقى";
  } else {
    clearInterval(musicInterval);
    isPlaying = false;
    musicBtn.textContent = "🎵 تشغيل الموسيقى";
  }
});