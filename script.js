const canvas = document.getElementById("confetti");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const colors = ["#ff0", "#ff4d4d", "#4da6ff", "#4dff88", "#ffffff", "#ff66ff"];

let confetti = [];

// 🎊 particles
for (let i = 0; i < 300; i++) {
  confetti.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 6 + 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    speed: Math.random() * 4 + 1
  });
}

function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  confetti.forEach(c => {
    ctx.beginPath();
    ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
    ctx.fillStyle = c.color;
    ctx.fill();

    c.y += c.speed;

    if (c.y > canvas.height) {
      c.y = 0;
      c.x = Math.random() * canvas.width;
    }
  });
}

setInterval(draw, 16);

// 🎵 music start
function startExperience() {
  const music = document.getElementById("music");
  music.volume = 0.5;
  music.play();

  document.querySelector("button").style.display = "none";
}

// ✨ click sparkles
document.addEventListener("click", (e) => {
  for (let i = 0; i < 8; i++) {
    const spark = document.createElement("div");
    spark.style.position = "absolute";
    spark.style.left = e.clientX + "px";
    spark.style.top = e.clientY + "px";
    spark.style.width = "6px";
    spark.style.height = "6px";
    spark.style.background = "white";
    spark.style.borderRadius = "50%";
    spark.style.pointerEvents = "none";
    document.body.appendChild(spark);

    const angle = Math.random() * 2 * Math.PI;
    const speed = Math.random() * 5;

    let x = 0, y = 0;

    const anim = setInterval(() => {
      x += Math.cos(angle) * speed;
      y += Math.sin(angle) * speed;

      spark.style.transform = `translate(${x}px, ${y}px)`;
      spark.style.opacity -= 0.03;

      if (spark.style.opacity <= 0) {
        clearInterval(anim);
        spark.remove();
      }
    }, 16);
  }
});