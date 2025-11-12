const music = document.getElementById('bgMusic');
const playBtn = document.getElementById('playMusic');
let isPlaying = false; 

playBtn.addEventListener('click', () => {
  if (!isPlaying) {
    music.play();
    playBtn.textContent = "Hentikan Musik";
    isPlaying = true;
  } else {
    music.pause();
    playBtn.textContent = "Putar Musik";
    isPlaying = false;
  }
});

const popup = document.getElementById('popup');
const text = document.getElementById('motivationText');
const closeBtn = document.getElementById('closePopup');
const buttons = document.querySelectorAll('.motivationBtn');

const motivationMap = {
  "Kupu-kupu": "Semoga setiap kali kamu memakainya, kamu ingat kalau kamu udah sejauh ini, dan kamu harus terus berkembang jadi sosok yang lebih indah dari kemarin ",
  "Bulan": "Bulan ga selalu utuh, tapi dia tetap bersinar, dan dia mengingatkan bahwa gapapa kalau kadang kita ga sempurna ",
  "Keychain": "keychain ini ada gambar musik nya yang bisa di scan pake apk sportify, aku cariin lagu ini khusus dengan makna khusus. susah tau nyarinyaaa, tapi aku paksa sampe dapet "
};

buttons.forEach(btn => {
  btn.addEventListener('click', () => {
    const message = motivationMap[btn.textContent.trim()] || "Kamu hebat!";
    text.textContent = message;
    popup.classList.add('show'); 
  });
});

closeBtn.addEventListener('click', () => popup.classList.remove('show'));

const envelopeBtn = document.getElementById('openEnvelope');
const riddlePopup = document.getElementById('riddlePopup');
const letterPopup = document.getElementById('letterPopup');
const submitRiddle = document.getElementById('submitRiddle');
const closeLetter = document.getElementById('closeLetter');
const answerInput = document.getElementById('riddleAnswer');
const feedback = document.getElementById('riddleFeedback');

const correctAnswer = "backstreet"; 

envelopeBtn.addEventListener('click', () => {
  riddlePopup.classList.add('show');
});

submitRiddle.addEventListener('click', () => {
  const answer = answerInput.value.trim().toLowerCase();
  if (answer === correctAnswer) {
    riddlePopup.classList.remove('show');
    letterPopup.classList.add('show');
    feedback.textContent = "";
  } else {
    feedback.textContent = "Heheh salah 😝 coba lagi~";
    feedback.style.color = "red";
  }
});

closeLetter.addEventListener('click', () => {
  letterPopup.classList.remove('show');
});

const slides = document.querySelectorAll(".letter-slide");
let currentSlide = 0;

const prevSlideBtn = document.getElementById("prevSlide");
const nextSlideBtn = document.getElementById("nextSlide");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
  });

  if (index === slides.length - 1) {
    nextSlideBtn.disabled = true;
    nextSlideBtn.style.opacity = "0.5";
    nextSlideBtn.style.cursor = "not-allowed";
  } else {
    nextSlideBtn.disabled = false;
    nextSlideBtn.style.opacity = "1";
    nextSlideBtn.style.cursor = "pointer";
  }

  if (index === 0) {
    prevSlideBtn.disabled = true;
    prevSlideBtn.style.opacity = "0.5";
    prevSlideBtn.style.cursor = "not-allowed";
  } else {
    prevSlideBtn.disabled = false;
    prevSlideBtn.style.opacity = "1";
    prevSlideBtn.style.cursor = "pointer";
  }
}

prevSlideBtn.addEventListener("click", () => {
  if (currentSlide > 0) {
    currentSlide--;
    showSlide(currentSlide);
  }
});

nextSlideBtn.addEventListener("click", () => {
  if (currentSlide < slides.length - 1) {
    currentSlide++;
    showSlide(currentSlide);
  }
});

showSlide(currentSlide);
