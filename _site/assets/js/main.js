const phrases = [
  "Plant Molecular Biologist",
  "Bioinformatician",
  "Computational Biologist",
  "Science Communicator"
];
 
const typedText = document.getElementById("typed-text");
 
if (typedText) {
 
  let phraseIndex = 0;
  let characterIndex = 0;
  let deleting = false;
 
  function typeText() {
 
    const phrase = phrases[phraseIndex];
 
    if (deleting) {
      characterIndex--;
    } else {
      characterIndex++;
    }
 
    typedText.textContent = phrase.substring(0, characterIndex);
 
    let speed = deleting ? 50 : 100;
 
    if (!deleting && characterIndex === phrase.length) {
      deleting = true;
      speed = 1800;
    }
 
    if (deleting && characterIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
      speed = 400;
    }
 
    setTimeout(typeText, speed);
  }
 
  typeText();
}
