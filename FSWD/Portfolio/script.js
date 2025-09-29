// Scroll reveal animation
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
  sections.forEach(section => {
    const rect = section.getBoundingClientRect();
    if(rect.top < window.innerHeight - 100){
      section.style.opacity = 1;
      section.style.transform = 'translateY(0)';
    }
  });
});

// Typing effect
const typing = document.querySelector('.typing');
const texts = ["Web Developer", "AI Enthusiast", "Problem Solver"];
let count = 0;
let index = 0;
let currentText = '';
let letter = '';

function type() {
  if(count === texts.length) count = 0;
  currentText = texts[count];
  letter = currentText.slice(0, ++index);
  typing.textContent = letter;
  if(letter.length === currentText.length){
    setTimeout(() => {
      index = 0;
      count++;
      type();
    }, 2000);
  } else {
    setTimeout(type, 200);
  }
}

type();
