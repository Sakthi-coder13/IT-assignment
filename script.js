document.addEventListener("DOMContentLoaded", () => {
  const modal = document.getElementById("modalOverlay");
  const authTrigger = document.getElementById("authTrigger");
  const closeBtn = document.querySelector(".modal-close");

  const loginPanel = document.getElementById("loginPanel");
  const signupPanel = document.getElementById("signupPanel");
  const toSignup = document.getElementById("toSignup");
  const toLogin = document.getElementById("toLogin");

  // 1. MODAL TOGGLE
  authTrigger.onclick = () => (modal.style.display = "flex");
  closeBtn.onclick = () => (modal.style.display = "none");

  toSignup.onclick = () => {
    loginPanel.classList.add("hidden");
    signupPanel.classList.remove("hidden");
  };
  toLogin.onclick = () => {
    signupPanel.classList.add("hidden");
    loginPanel.classList.remove("hidden");
  };

  // 2. AUTHENTICATION LOGIC
  const signupForm = document.getElementById("signupForm");
  const loginForm = document.getElementById("loginForm");
  const sPass = document.getElementById("sPass");
  const bar = document.getElementById("strengthBar");

  // Strength Meter
  sPass.oninput = () => {
    const len = sPass.value.length;
    if (len < 4) {
      bar.style.width = "30%";
      bar.style.background = "#dc2626";
    } else if (len < 8) {
      bar.style.width = "60%";
      bar.style.background = "#f59e0b";
    } else {
      bar.style.width = "100%";
      bar.style.background = "#16a34a";
    }
  };

  signupForm.onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById("sEmail").value;
    const pass = sPass.value;
    localStorage.setItem("userDB", JSON.stringify({ email, pass }));
    alert("Account Created Successfully!");
    toLogin.click();
  };

  loginForm.onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById("lEmail").value;
    const pass = document.getElementById("lPass").value;
    const error = document.getElementById("lError");

    const stored = JSON.parse(localStorage.getItem("userDB"));

    if (stored && email === stored.email && pass === stored.pass) {
      error.classList.add("hidden");
      alert("Login Successful! Welcome to Gushwork.");
      modal.style.display = "none";
      authTrigger.innerText = "Dashboard";
      authTrigger.style.background = "#16a34a";
    } else {
      error.classList.remove("hidden");
    }
  };

  // 3. PRECISION ZOOM ENGINE
  const container = document.getElementById("zoomContainer");
  const img = document.getElementById("mainImage");
  const lens = document.getElementById("lens");
  const result = document.getElementById("zoomResult");

  container.onmousemove = (e) => {
    lens.style.display = "block";
    result.style.display = "block";

    const rect = img.getBoundingClientRect();
    let x = e.clientX - rect.left - lens.offsetWidth / 2;
    let y = e.clientY - rect.top - lens.offsetHeight / 2;

    // Limit boundaries
    if (x < 0) x = 0;
    if (y < 0) y = 0;
    if (x > img.width - lens.offsetWidth) x = img.width - lens.offsetWidth;
    if (y > img.height - lens.offsetHeight) y = img.height - lens.offsetHeight;

    lens.style.left = x + "px";
    lens.style.top = y + "px";

    // Zoom Power (e.g., 2.5x)
    const ratio = 2.5;
    result.style.backgroundImage = `url('${img.src}')`;
    result.style.backgroundSize = img.width * ratio + "px";
    result.style.backgroundPosition = `-${x * ratio}px -${y * ratio}px`;
  };

  container.onmouseleave = () => {
    lens.style.display = "none";
    result.style.display = "none";
  };
});
