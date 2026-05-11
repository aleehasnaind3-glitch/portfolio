// Typing Animation

const typing = document.querySelector(".typing");

const words = [
  "Web Developer",
  "UI/UX Designer",
  "Freelancer",
  "Creative Coder"
];

let wordIndex = 0;
let charIndex = 0;
let currentWord = "";
let isDeleting = false;

function typeEffect(){

  currentWord = words[wordIndex];

  if(!isDeleting){
    typing.textContent =
    currentWord.substring(0,charIndex + 1);

    charIndex++;

    if(charIndex === currentWord.length){
      isDeleting = true;
      setTimeout(typeEffect,1000);
      return;
    }

  } else {

    typing.textContent =
    currentWord.substring(0,charIndex - 1);

    charIndex--;

    if(charIndex === 0){
      isDeleting = false;
      wordIndex++;

      if(wordIndex === words.length){
        wordIndex = 0;
      }
    }
  }

  setTimeout(typeEffect,isDeleting ? 60 : 120);
}

typeEffect();


// Contact Form

const form = document.querySelector(".contact-form");

form.addEventListener("submit",(e)=>{
  e.preventDefault();
  alert("Message Sent Successfully!");
});