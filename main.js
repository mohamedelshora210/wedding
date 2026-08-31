// يمكنك تغيير التاريخ والوقت القادم هنا (الصيغة: YYYY-MM-DDTHH:mm:ss أو Month DD, YYYY HH:mm:ss)
// مثال: 15 نوفمبر 2026 الساعة 6:00 مساءً
const targetDate = new Date('November 15, 2026 18:00:00').getTime();

const daysEl = document.getElementById('days');
const hoursEl = document.getElementById('hours');
const minutesEl = document.getElementById('minutes');
const secondsEl = document.getElementById('seconds');
const countdownEl = document.getElementById('countdown');
const messageEl = document.getElementById('message');

// دالة لتحديث الرقم مع تشغيل أنيميشن خفيف عند التغيير فقط
function updateUnit(element, newValue) {
  if (element.textContent !== newValue) {
    element.textContent = newValue;
    element.classList.remove('tick');
    // إعادة تفعيل الأنيميشن (reflow)
    void element.offsetWidth;
    element.classList.add('tick');
  }
}

function updateCountdown() {
  const now = new Date().getTime();
  const distance = targetDate - now;

  // إذا انتهى الوقت أو حان الموعد، تظهر رسالة التهنئة
  if (distance < 0) {
    countdownEl.hidden = true;
    messageEl.hidden = false;
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  // تحديث الأرقام مع الأنيميشن الخفيف
  updateUnit(daysEl, String(days).padStart(3, '0'));
  updateUnit(hoursEl, String(hours).padStart(2, '0'));
  updateUnit(minutesEl, String(minutes).padStart(2, '0'));
  updateUnit(secondsEl, String(seconds).padStart(2, '0'));
}

// تشغيل التايمر فورياً ثم كل ثانية
updateCountdown();
setInterval(updateCountdown, 1000);

/* ==========================================================
   غلاف الدعوة الافتتاحي الفاخر (Open Invitation)
   ========================================================== */
const invitationOverlay = document.getElementById('invitationOverlay');
const openCardBtn = document.getElementById('openCardBtn');

function openInvitation() {
  if (!invitationOverlay) return;
  // تشغيل الموسيقى فوراً 100% بنقرة فتح الدعوة
  playMusic();
  // إخفاء الغلاف بسلاسة
  invitationOverlay.classList.add('opened');
}

if (openCardBtn) {
  openCardBtn.addEventListener('click', openInvitation);
}

/* ==========================================================
   التحكم في تشغيل وكتم صوت الموسيقى / الأغنية
   ========================================================== */
const bgMusic = document.getElementById('bgMusic');
const musicBtn = document.getElementById('musicBtn');

let isPlaying = false;
let userMutedManually = false;

// دالة لتشغيل الموسيقى
function playMusic() {
  if (!bgMusic || userMutedManually) return;
  bgMusic.muted = false;
  bgMusic.volume = 1.0;
  
  const playPromise = bgMusic.play();
  if (playPromise !== undefined) {
    playPromise.then(() => {
      isPlaying = true;
      musicBtn.classList.remove('muted');
      removeAllInteractionListeners();
    }).catch(() => {
      // المتصفح أجّل التشغيل لحين أول تفاعل (لا نجعل الزر muted بل ننتظر التفاعل)
      isPlaying = false;
    });
  }
}

// دالة لإيقاف / كتم الموسيقى يدوياً من المستخدم
function pauseMusic() {
  if (!bgMusic) return;
  bgMusic.pause();
  isPlaying = false;
  userMutedManually = true;
  musicBtn.classList.add('muted');
}

// محاولة التشغيل الفوري
playMusic();
window.addEventListener('DOMContentLoaded', playMusic);
window.addEventListener('load', playMusic);

// قائمة الأحداث لبدء الصوت فور أول لمسة أو حركة على الصفحة
const interactionEvents = ['pointerdown', 'touchstart', 'touchend', 'click', 'keydown', 'scroll'];

function handleFirstInteraction() {
  if (!isPlaying && !userMutedManually) {
    playMusic();
  }
}

function removeAllInteractionListeners() {
  interactionEvents.forEach((eventType) => {
    window.removeEventListener(eventType, handleFirstInteraction);
    document.removeEventListener(eventType, handleFirstInteraction);
  });
}

// إضافة المستمعين للأحداث لضمان التشغيل فوراً مع أول لمسة
interactionEvents.forEach((eventType) => {
  window.addEventListener(eventType, handleFirstInteraction, { passive: true, once: true });
  document.addEventListener(eventType, handleFirstInteraction, { passive: true, once: true });
});

// عند الضغط المباشر على زر الصوت
musicBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  if (isPlaying) {
    pauseMusic();
  } else {
    userMutedManually = false;
    playMusic();
  }
});