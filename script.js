function drawAvatar() {
  const canvas = document.getElementById("avatarCanvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const w = canvas.width;
  const h = canvas.height;

  ctx.clearRect(0, 0, w, h);

  // Background halo for 3D look
  const halo = ctx.createRadialGradient(120, 100, 10, 120, 110, 130);
  halo.addColorStop(0, "rgba(99, 102, 241, 0.35)");
  halo.addColorStop(1, "rgba(30, 41, 59, 0)");
  ctx.fillStyle = halo;
  ctx.fillRect(0, 0, w, h);

  // Soft ground shadow
  ctx.beginPath();
  ctx.ellipse(120, 224, 82, 16, 0, 0, Math.PI * 2);
  ctx.fillStyle = "rgba(2, 6, 23, 0.35)";
  ctx.fill();

  // Torso (hoodie)
  const torsoGrad = ctx.createLinearGradient(70, 164, 170, 236);
  torsoGrad.addColorStop(0, "#374151");
  torsoGrad.addColorStop(1, "#111827");
  ctx.fillStyle = torsoGrad;
  ctx.beginPath();
  ctx.roundRect(68, 162, 104, 76, 18);
  ctx.fill();

  // Neck
  ctx.fillStyle = "#dfb07a";
  ctx.fillRect(106, 144, 28, 22);

  // Face base
  const faceGrad = ctx.createRadialGradient(102, 102, 6, 120, 118, 70);
  faceGrad.addColorStop(0, "#ffd8a8");
  faceGrad.addColorStop(1, "#e7b780");
  ctx.fillStyle = faceGrad;
  ctx.beginPath();
  ctx.ellipse(120, 110, 54, 60, 0, 0, Math.PI * 2);
  ctx.fill();

  // Face shadow
  ctx.fillStyle = "rgba(120, 78, 43, 0.14)";
  ctx.beginPath();
  ctx.ellipse(138, 118, 20, 36, -0.2, 0, Math.PI * 2);
  ctx.fill();

  // Hair (3D shaded)
  const hairGrad = ctx.createLinearGradient(70, 50, 170, 120);
  hairGrad.addColorStop(0, "#334155");
  hairGrad.addColorStop(1, "#020617");
  ctx.fillStyle = hairGrad;
  ctx.beginPath();
  ctx.moveTo(64, 106);
  ctx.quadraticCurveTo(72, 56, 120, 52);
  ctx.quadraticCurveTo(170, 56, 178, 102);
  ctx.quadraticCurveTo(162, 92, 138, 94);
  ctx.quadraticCurveTo(108, 94, 86, 106);
  ctx.closePath();
  ctx.fill();

  // Hair highlight
  ctx.strokeStyle = "rgba(148, 163, 184, 0.38)";
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(90, 70);
  ctx.quadraticCurveTo(122, 58, 150, 76);
  ctx.stroke();

  // Eyes
  ctx.fillStyle = "#0f172a";
  ctx.beginPath();
  ctx.ellipse(100, 114, 6, 5, 0, 0, Math.PI * 2);
  ctx.ellipse(140, 114, 6, 5, 0, 0, Math.PI * 2);
  ctx.fill();

  // Eye glow
  ctx.fillStyle = "#f8fafc";
  ctx.beginPath();
  ctx.arc(102, 112, 1.4, 0, Math.PI * 2);
  ctx.arc(142, 112, 1.4, 0, Math.PI * 2);
  ctx.fill();

  // Brows
  ctx.strokeStyle = "#1e293b";
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  ctx.moveTo(92, 102);
  ctx.quadraticCurveTo(100, 96, 110, 101);
  ctx.moveTo(130, 101);
  ctx.quadraticCurveTo(140, 96, 148, 102);
  ctx.stroke();

  // Nose and mouth
  ctx.strokeStyle = "#c78f5f";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 118);
  ctx.quadraticCurveTo(117, 128, 121, 132);
  ctx.stroke();

  ctx.strokeStyle = "#f43f5e";
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.arc(120, 139, 11, 0.2, Math.PI - 0.2);
  ctx.stroke();

  // Arms holding laptop (slight perspective)
  ctx.fillStyle = "#1f2937";
  ctx.beginPath();
  ctx.roundRect(60, 176, 28, 44, 12);
  ctx.roundRect(152, 176, 28, 44, 12);
  ctx.fill();

  // Laptop base
  const laptopGrad = ctx.createLinearGradient(56, 168, 184, 224);
  laptopGrad.addColorStop(0, "#94a3b8");
  laptopGrad.addColorStop(1, "#475569");
  ctx.fillStyle = laptopGrad;
  ctx.beginPath();
  ctx.roundRect(52, 170, 136, 54, 10);
  ctx.fill();

  // Laptop screen edge (opened look)
  ctx.fillStyle = "#0b1220";
  ctx.beginPath();
  ctx.roundRect(62, 178, 116, 34, 6);
  ctx.fill();

  // Code lines on screen
  ctx.strokeStyle = "#22d3ee";
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(72, 188);
  ctx.lineTo(118, 188);
  ctx.moveTo(72, 194);
  ctx.lineTo(134, 194);
  ctx.moveTo(72, 200);
  ctx.lineTo(106, 200);
  ctx.stroke();

  // Laptop logo
  ctx.fillStyle = "rgba(226, 232, 240, 0.85)";
  ctx.beginPath();
  ctx.arc(120, 218, 4, 0, Math.PI * 2);
  ctx.fill();

  // Hoodie zipper highlight
  ctx.strokeStyle = "rgba(148, 163, 184, 0.45)";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(120, 162);
  ctx.lineTo(120, 236);
  ctx.stroke();
}

function setupThemePicker() {
  const body = document.body;
  const buttons = document.querySelectorAll(".theme-btn");
  if (!buttons.length) return;

  const applyTheme = (themeClass) => {
    body.classList.remove("theme-sunset", "theme-mint");
    if (themeClass !== "theme-dark") {
      body.classList.add(themeClass);
    }

    buttons.forEach((btn) => {
      btn.classList.toggle("is-active", btn.dataset.theme === themeClass);
    });
  };

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const themeClass = btn.dataset.theme || "theme-dark";
      applyTheme(themeClass);
      localStorage.setItem("cardTheme", themeClass);
    });
  });

  const savedTheme = localStorage.getItem("cardTheme") || "theme-dark";
  applyTheme(savedTheme);
}

window.addEventListener("DOMContentLoaded", () => {
  drawAvatar();
  setupThemePicker();
});
