/* ===========================
   CLEAN single script.js
   Paste this whole file (replace existing script.js)
   =========================== */

/* ------------------ PARTICLES ------------------ */
function createParticles() {
  const particlesContainer = document.getElementById('particles');
  if (!particlesContainer) return;
  const particleCount = 20;

  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.classList.add('particle');

    const size = Math.random() * 10 + 5;
    particle.style.width = `${size}px`;
    particle.style.height = `${size}px`;
    particle.style.left = `${Math.random() * 100}%`;

    const duration = Math.random() * 10 + 15;
    particle.style.animationDuration = `${duration}s`;
    particle.style.animationDelay = `${Math.random() * 5}s`;

    particlesContainer.appendChild(particle);
  }
}

/* --------------- COLORFUL PAPERS --------------- */
function createColorfulPapers() {
  const colors = [
    '#FF5252','#FF4081','#E040FB','#7C4DFF','#536DFE','#448AFF','#40C4FF','#18FFFF',
    '#64FFDA','#69F0AE','#B2FF59','#EEFF41','#FFFF00','#FFD740','#FFAB40','#FF6E40'
  ];

  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      const paper = document.createElement('div');
      paper.classList.add('color-paper');

      paper.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      paper.style.left = `${Math.random() * 100}%`;

      const size = Math.random() * 15 + 10;
      paper.style.width = `${size}px`;
      paper.style.height = `${size * 1.5}px`;
      paper.style.transform = `rotate(${Math.random() * 360}deg)`;

      const duration = 3 + Math.random() * 4;
      paper.style.animationDuration = `${duration}s`;

      document.body.appendChild(paper);
      setTimeout(() => {
        if (paper.parentNode) paper.remove();
      }, duration * 1000);

    }, i * 150);
  }
}

/* ----------------- SUCCESS POPUP ----------------- */
function showSuccessMessage(username) {
  // create popup
  const successDiv = document.createElement('div');
  successDiv.className = 'success-message-popup';
  successDiv.innerHTML = `
    <h2>Login Successful!</h2>
    <p>Welcome, ${username}!</p>
    <button id="continueBtn">Continue</button>
  `;
  document.body.appendChild(successDiv);

  // continue button behavior: fully remove popup and show vehicle page
  document.getElementById('continueBtn').addEventListener('click', () => {
    successDiv.remove();
    const loginPage = document.getElementById("loginPage");
    const vehiclePage = document.getElementById("vehiclePage");
    if (loginPage) loginPage.style.display = "none";
    if (vehiclePage) vehiclePage.style.display = "block";
    // ensure pointer-events restored (in case styles changed)
    document.body.style.pointerEvents = "auto";
  });
}

/* ----------------- ERROR POPUP ----------------- */
function showErrorMessage() {
  const errorDiv = document.createElement('div');
  errorDiv.className = 'error-message-popup';
  errorDiv.innerHTML = `
    <h2>Login Failed!</h2>
    <p>Invalid username or password.</p>
    <button id="okBtn">OK</button>
  `;
  document.body.appendChild(errorDiv);
  document.getElementById('okBtn').onclick = () => errorDiv.remove();
}

/* ------------------- LOGIN HANDLER ------------------- */
document.addEventListener('DOMContentLoaded', () => {
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const username = document.getElementById('username').value.trim();
      const password = document.getElementById('password').value.trim();
      const loginBtn = document.querySelector('.login-btn');
      const loginBox = document.getElementById('loginPage');

      const realUser = "Madhavan";
      const realPass = "@1984";

      if (username === realUser && password === realPass) {
        if (loginBtn) {
          loginBtn.innerHTML = "Logging in...";
          loginBtn.style.opacity = "0.8";
        }

        createColorfulPapers();

        setTimeout(() => {
          if (loginBox) loginBox.classList.add("fly-out");

          setTimeout(() => {
            showSuccessMessage(username);
            if (loginBtn) {
              loginBtn.innerHTML = "Login";
              loginBtn.style.opacity = "1";
            }
          }, 800);
        }, 1500);
      } else {
        if (loginBox) {
          loginBox.classList.add("shake");
          setTimeout(() => loginBox.classList.remove("shake"), 500);
        }
        setTimeout(showErrorMessage, 300);
        const passEl = document.getElementById('password');
        if (passEl) passEl.value = '';
      }
    });
  }

  // mobile-friendly vehicle number focus (click works on desktop & mobile)
  const vehicleInput = document.getElementById("vehicleNumber");
  if (vehicleInput) {
    vehicleInput.addEventListener("click", function () {
      this.focus();
    });
  }

  // initialize particles on load
  createParticles();
});

/* ------------- IMAGE VALIDATION & PREVIEW ------------- */
/*
  - single function used by all <input type="file" onchange="validateAndPreviewImage(event,'front')">
  - accepts any image MIME (image/*), rejects non-image
  - shows progress bar, success/error messages and preview image
*/
function validateAndPreviewImage(event, id) {
  const file = event.target.files && event.target.files[0];
  if (!file) return;

  const img = document.getElementById(id);
  const err = document.getElementById(id + '-error');
  const ok = document.getElementById(id + '-success');
  const pc = document.getElementById(id + '-progress');
  const pb = document.getElementById(id + '-progress-bar');

  if (err) err.style.display = 'none';
  if (ok) ok.style.display = 'none';
  if (pc) pc.style.display = 'block';
  if (pb) pb.style.width = '0%';
  if (img) img.style.display = 'none';

  // quick MIME check
  if (!file.type || !file.type.startsWith('image/')) {
    if (err) { err.innerText = "Only image files allowed!"; err.style.display = 'block'; }
    event.target.value = "";
    if (pc) pc.style.display = 'none';
    return;
  }

  // animate progress then show preview
  let progress = 0;
  const loader = setInterval(() => {
    progress += Math.random() * 20;
    if (pb) pb.style.width = Math.min(progress, 100) + '%';

    if (progress >= 100) {
      clearInterval(loader);
      if (pc) pc.style.display = 'none';

      // show success and preview
      if (ok) ok.style.display = 'block';
      if (img) {
        img.src = URL.createObjectURL(file);
        img.style.display = 'block';
        img.style.width = '100%';
        img.style.maxHeight = '250px';
        img.style.objectFit = 'contain';
      }
    }
  }, 60);
}

/* ----------------- GENERATE JPEG (COMPOSITE) ----------------- */
function generateJPEG() {
  const vehicleNoEl = document.getElementById("vehicleNumber");
  const vehicleNo = vehicleNoEl ? vehicleNoEl.value.trim() : '';
  if (!vehicleNo) { alert("Enter vehicle number."); return; }

  const ids = ["front", "back", "left", "right", "odomeeter", "chassis"];
  const uploaded = ids.filter(id => {
    const img = document.getElementById(id);
    return img && img.src && img.style.display !== "none";
  });

  if (uploaded.length === 0) { alert("Upload at least one image."); return; }

  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  const W = 1000, H = 1500;
  canvas.width = W; canvas.height = H;
  ctx.fillStyle = "#fff"; ctx.fillRect(0, 0, W, H);

  ctx.fillStyle = "#000";
  ctx.font = "32px Arial";
  ctx.fillText("Vehicle Number: " + vehicleNo, 40, 60);

  const imgW = 400, imgH = 300;
  let y = 120;
  for (let i = 0; i < uploaded.length; i += 2) {
    const img1 = document.getElementById(uploaded[i]);
    if (img1) ctx.drawImage(img1, 50, y, imgW, imgH);

    if (i + 1 < uploaded.length) {
      const img2 = document.getElementById(uploaded[i + 1]);
      if (img2) ctx.drawImage(img2, 550, y, imgW, imgH);
    }
    y += imgH + 60;
  }

  const link = document.createElement("a");
  link.download = vehicleNo.replace(/\s+/g, "_") + ".jpeg";
  link.href = canvas.toDataURL("image/jpeg");
  link.click();
}

/* ---------------------- LOGOUT ---------------------- */
function logout() {
  const vehiclePage = document.getElementById('vehiclePage');
  const loginPage = document.getElementById('loginPage');
  if (vehiclePage) vehiclePage.style.display = 'none';
  if (loginPage) loginPage.style.display = 'block';

  const ids = ["front", "back", "left", "right", "odomeeter", "chassis"];
  ids.forEach(id => {
    const img = document.getElementById(id);
    if (img) { img.src = ""; img.style.display = 'none'; }
    const input = document.querySelector(`#${id}`) ? document.querySelector(`#${id}`) : null;
    // if your input element has a different selector, keep it in HTML as <input id="frontInput" ...>
    // but current HTML uses <input onchange="validateAndPreviewImage(event,'front')"> so we clear via parent query:
    const parentInput = img ? img.parentElement.querySelector("input") : null;
    if (parentInput) parentInput.value = "";
    const err = document.getElementById(id + "-error");
    const ok = document.getElementById(id + "-success");
    if (err) err.style.display = 'none';
    if (ok) ok.style.display = 'none';
  });

  const vno = document.getElementById("vehicleNumber");
  if (vno) vno.value = "";
}

/* -------------------- ONLOAD -------------------- */
window.onload = function () {
  createParticles();
  // ensure vehiclePage hidden at start if exists
  const vehiclePage = document.getElementById('vehiclePage');
  if (vehiclePage) vehiclePage.style.display = 'none';
};



function logout() {
    // Remove login session
    localStorage.removeItem("isLoggedIn");

    // Hide vehicle page
    document.getElementById("vehiclePage").style.display = "none";

    // Reset login page inputs
    document.getElementById("username").value = "";
    document.getElementById("password").value = "";

    // Show login page
    document.getElementById("loginPage").style.display = "block";
}








