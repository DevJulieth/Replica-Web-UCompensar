document.getElementById('year').textContent = new Date().getFullYear();

const navToggle = document.getElementById('nav-toggle');
const navList = document.getElementById('nav-list');
navToggle?.addEventListener('click', () => {
  navList.classList.toggle('show');
});

const toggle = document.getElementById("menu-toggle");
const nav = document.getElementById("nav");

toggle.addEventListener("click", () => {
  nav.classList.toggle("active");
});

let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

setInterval(nextSlide, 5000);

dots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    currentSlide = index;
    showSlide(currentSlide);
  });
});

document.addEventListener('DOMContentLoaded', function() {
  const statTabs = document.querySelectorAll('.stat-tab');
  const statContents = document.querySelectorAll('.stat-content');

  console.log('Tabs encontrados:', statTabs.length);
  console.log('Contenidos encontrados:', statContents.length); 

  statTabs.forEach(tab => {
    tab.addEventListener('click', function() {
      const targetTab = this.getAttribute('data-tab');
      console.log('Tab clickeado:', targetTab);
      
      statTabs.forEach(t => t.classList.remove('active'));
      statContents.forEach(c => c.classList.remove('active'));
      
      this.classList.add('active');
      const targetContent = document.getElementById(targetTab);
      if (targetContent) {
        targetContent.classList.add('active');
      } else {
        console.error('Contenido no encontrado para:', targetTab);
      }
    });
  });
});