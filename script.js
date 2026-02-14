const envelopeBtn = document.getElementById("envelopeBtn");
const modal = document.getElementById("couponModal");
const closeBtn = document.getElementById("closeBtn");
const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

let opened = false;
let particles = [];

function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * dpr);
  canvas.height = Math.floor(window.innerHeight * dpr);
  canvas.style.width = window.innerWidth + "px";
  canvas.style.height = window.innerHeight + "px";
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function launchConfetti() {
  resizeCanvas();

  const count = 140;
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: -20 - Math.random() * 200,
    vx: (Math.random() - 0.5) * 3,
    vy: 2 + Math.random() * 4,
    size: 3 + Math.random() * 4,
    life: 120 + Math.floor(Math.random() * 40),
    rot: Math.random() * Math.PI * 2,
    vr: (Math.random() - 0.5) * 0.2,
  }));

  animate();
}

function animate() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.03;
    p.rot += p.vr;
    p.life--;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.rot);
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    ctx.fillRect(-p.size, -p.size, p.size * 2, p.size * 1.2);
    ctx.restore();
  });

  particles = particles.filter(
    (p) => p.life > 0 && p.y < window.innerHeight + 40
  );

  if (particles.length) {
    requestAnimationFrame(animate);
  } else {
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  }
}

envelopeBtn.addEventListener("click", () => {
  if (opened) return;
  opened = true;
  envelopeBtn.classList.add("open");
  setTimeout(() => {
    modal.classList.remove("hidden");
    launchConfetti();
  }, 900);
});

closeBtn.addEventListener("click", () => {
  modal.classList.add("hidden");
});
