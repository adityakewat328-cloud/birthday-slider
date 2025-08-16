document.addEventListener("DOMContentLoaded", function () {
  startSlider();
  launchBalloons();
  launchHearts();
  fireworks();

  // 🎵 Play Music Button
  const playBtn = document.getElementById("playMusicBtn");
  const music = document.getElementById("bg-music");

  playBtn.addEventListener("click", () => {
    if (music) {
      music.volume = 0.5;
      music.play().catch(() => console.log("Music play failed"));
      playBtn.style.display = "none"; // hide button after playing
    }
  });

  // 🎁 Gift Reveal with Confetti
  const giftBtn = document.getElementById("giftBtn");
  if (giftBtn) {
    giftBtn.addEventListener("click", () => {
      document.getElementById("giftContent").classList.remove("hidden");
      giftBtn.style.display = "none";
      typeSurpriseMessage("🎁Happiest Birthday to the girl I admire the most! 🎉💖 Thank you for coming into my life — I couldn’t ask for more from God. 🙏 You’ve changed me completely, from top to bottom. 💫 Thank you for being there whenever I needed you the most. 🤗 I hope this year will be your best one yet! 🌟 Have a wonderful day, cutie! 🥰🎂");
      launchConfetti();
    });
  }
});

/* 🎞️ Slider */
let slideIndex = 0;
let slideInterval;

function startSlider() {
  showSlides(); // show first slide immediately
  slideInterval = setInterval(showSlides, 3000); // change slide every 3 sec
}

function showSlides() {
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");

  slides.forEach(s => s.style.display = "none");
  dots.forEach(d => d.classList.remove("active-dot"));

  slideIndex++;
  if (slideIndex > slides.length) slideIndex = 1;

  slides[slideIndex - 1].style.display = "block";
  dots[slideIndex - 1].classList.add("active-dot");
}

/* 🎈 Balloons */
function launchBalloons() {
  setInterval(() => {
    const balloon = document.createElement("div");
    balloon.className = "balloon";
    balloon.style.left = Math.random() * window.innerWidth + "px";
    balloon.style.background = `hsl(${Math.random() * 360}, 70%, 60%)`;
    document.body.appendChild(balloon);
    setTimeout(() => balloon.remove(), 8000);
  }, 800);
}

/* ❤️ Hearts */
function launchHearts() {
  setInterval(() => {
    const heart = document.createElement("div");
    heart.className = "heart";
    heart.style.left = Math.random() * window.innerWidth + "px";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 6000);
  }, 1200);
}

/* ✍️ Typewriter */
function typeWriter(elementId, text) {
  let i = 0;
  function typing() {
    if (i < text.length) {
      document.getElementById(elementId).innerHTML += text.charAt(i);
      i++;
      setTimeout(typing, 50);
    }
  }
  typing();
}

function typeSurpriseMessage(text) {
  let idx = 0;
  const el = document.getElementById("surpriseText");
  el.innerHTML = "";
  function type() {
    if (idx < text.length) {
      el.innerHTML += text.charAt(idx);
      idx++;
      setTimeout(type, 80);
    }
  }
  type();
}

/* 🎆 Fireworks */
function fireworks() {
  const canvas = document.createElement("canvas");
  document.body.appendChild(canvas);
  const ctx = canvas.getContext("2d");

  function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  function random(min, max) { return Math.random() * (max - min) + min; }

  class Firework {
    constructor() {
      this.x = random(0, canvas.width);
      this.y = canvas.height;
      this.color = `hsl(${Math.random() * 360}, 100%, 50%)`;
      this.speedY = random(3, 6);
      this.exploded = false;
      this.particles = [];
    }
    update() {
      if (!this.exploded) {
        this.y -= this.speedY;
        if (this.speedY < 1) {
          this.exploded = true;
          for (let i = 0; i < 30; i++) this.particles.push(new Particle(this.x, this.y, this.color));
        }
        this.speedY *= 0.95;
      } else this.particles.forEach(p => p.update());
    }
    draw() {
      if (!this.exploded) {
        ctx.fillStyle = this.color;
        ctx.fillRect(this.x, this.y, 2, 2);
      } else this.particles.forEach(p => p.draw());
    }
  }

  class Particle {
    constructor(x, y, color) {
      this.x = x; this.y = y; this.color = color;
      this.speedX = random(-3, 3);
      this.speedY = random(-3, 3);
      this.alpha = 1;
    }
    update() { this.x += this.speedX; this.y += this.speedY; this.alpha -= 0.02; }
    draw() {
      ctx.globalAlpha = this.alpha;
      ctx.fillStyle = this.color;
      ctx.fillRect(this.x, this.y, 2, 2);
      ctx.globalAlpha = 1;
    }
  }

  let fireworksArr = [];
  setInterval(() => fireworksArr.push(new Firework()), 1500);

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    fireworksArr.forEach((f, i) => {
      f.update(); f.draw();
      if (f.exploded && f.particles.every(p => p.alpha <= 0)) fireworksArr.splice(i, 1);
    });
    requestAnimationFrame(animate);
  }
  animate();
}

/* 🎊 Confetti Explosion */
const confettiCanvas = document.getElementById("confettiCanvas");
const ctxConfetti = confettiCanvas ? confettiCanvas.getContext("2d") : null;
if (confettiCanvas) {
  confettiCanvas.width = window.innerWidth;
  confettiCanvas.height = window.innerHeight;
}
let confettis = [];
function launchConfetti() {
  if (!confettiCanvas) return;
  for (let i = 0; i < 200; i++) {
    confettis.push({
      x: Math.random() * confettiCanvas.width,
      y: Math.random() * confettiCanvas.height - confettiCanvas.height,
      r: Math.random() * 6 + 4,
      d: Math.random() * 10,
      color: `hsl(${Math.random() * 360},100%,50%)`
    });
  }
}
function drawConfetti() {
  if (!ctxConfetti) return;
  ctxConfetti.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);
  confettis.forEach((c, i) => {
    ctxConfetti.fillStyle = c.color;
    ctxConfetti.fillRect(c.x, c.y, c.r, c.r);
    c.y += 2;
    if (c.y > confettiCanvas.height) confettis.splice(i, 1);
  });
  requestAnimationFrame(drawConfetti);
}
drawConfetti();

/* ✨ Cursor Sparkles */
document.addEventListener("mousemove", e => {
  const sparkle = document.createElement("div");
  sparkle.classList.add("sparkle");
  sparkle.style.left = e.pageX + "px";
  sparkle.style.top = e.pageY + "px";
  document.body.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 1000);
});
