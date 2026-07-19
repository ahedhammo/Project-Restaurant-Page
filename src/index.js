import aboutPage from "./about";
import homePage from "./home";
import menuPage from "./menu";

const content = document.getElementById('content')

function clearContent() {
  content.innerHTML = ""
}

function loadHome() {
  clearContent()
  homePage()
}
function loadAbout() {
  clearContent()
  aboutPage()
}
function loadMenu() {
  clearContent()
  menuPage()
}

document.querySelector('#home-btn').addEventListener('click', loadHome);
document.querySelector('#menu-btn').addEventListener('click', loadMenu);
document.querySelector('#about-btn').addEventListener('click', loadAbout);

loadHome()
