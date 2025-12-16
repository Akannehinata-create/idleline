window.onload = () => {
  document.getElementById("loading").style.display = "none";
};

function toggleTheme() {
  document.body.classList.toggle("light");
}

function openLogin() {
  document.getElementById("loginModal").style.display = "flex";
}
function closeLogin() {
  document.getElementById("loginModal").style.display = "none";
}
function fakeLogin() {
  document.getElementById("loginMsg").innerText = "Login gagal ❌ (dummy)";
}

let count = localStorage.getItem("visit") || 0;
count++;
localStorage.setItem("visit", count);
document.getElementById("count").innerText = count;
