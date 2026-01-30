// const btn = document.getElementById('menu-btn')
// const nav = document.getElementById('menu')

// btn.addEventListener('click', () => {
//   btn.classList.toggle('open')
//   nav.classList.toggle('flex')
//   nav.classList.toggle('hidden')
// })

const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", toggleMenu);

function toggleMenu() {
  hamburger.classList.toggle("open");
  menu.classList.toggle("hidden");
  menu.classList.toggle("block");
}
