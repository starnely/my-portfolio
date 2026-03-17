// Toggling the hamburger
const navLinks = document.querySelector('.js-nav-links');

const hamburger = document.querySelector('.js-hamburger');
hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('open');

    if (navLinks.classList.contains('open')) {
        hamburger.textContent = '✕';
    } else {
        hamburger.textContent = '☰';
    }
});

/*
//-----------------
// Typing Animation
//------------------
const phrases = ['beautiful websites.', 'clean code.', 'fast experiences.'];

let phraseIndex = 0;
let letterIndex = 0;
let isDeleting = false;

// Get the element to type into
const typedText = document.querySelector('.js-typed-text');



function type() {
    // Get the current phrase
    const currentPhrase = phrases[phraseIndex];

    if (!isDeleting) {
        typedText.textContent = currentPhrase.slice(0, letterIndex); //Typing
        letterIndex++;

        // After finishing typing the whole phrase
        if (letterIndex === currentPhrase.length) {
            isDeleting = true;
            setTimeout(type, 1500); //Pause before start deleting
            return;
        }
    } else {
        // Delete/remove one letter
        typedText.textContent = currentPhrase.slice(0, letterIndex);
        letterIndex--;

        // After deleting every letter in that phrase
        if (letterIndex === 0) {
            isDeleting = false;
            phraseIndex++; // Move to the next phrase

            // Now if i run all phrases, go back to the first phrase
            if (phraseIndex === phrases.length) {
                phraseIndex = 0;
            }
        }
    }

    // Run this function again after a short delay
    const speed = isDeleting ? 60 : 120; // delete faster than typing
    setTimeout(type, speed);
}

type(); // call the function:Simply run the animation

*/

// Declare and array of phrases i word to be typing 
const sentences = ['beautiful and responsive websites.', 'clean and clear code easy to read  and understand'];

let sentenceIndex = 0;
let letterIndex = 0;
let isTyping = true;

// Get the element to type into
const typedText = document.querySelector('.js-typed-text');

function type() {
    let currentSentence = sentences[sentenceIndex];

    // Typing here
    if (isTyping) {
        letterIndex++;
        typedText.textContent = currentSentence.slice(0, letterIndex);


        // If finished with the first word
        if (letterIndex === currentSentence.length) {
            isTyping = false;
            setTimeout(type, 1000); //Pause before deleting
            return;
        }
    } else {
        // delete the first sentence letter by letter
        typedText.textContent = currentSentence.slice(0, letterIndex);
        letterIndex--;

        // After finish dleting the first sentence
        if (letterIndex === 0) {
            isTyping = true;
            sentenceIndex++; //Move to the next phrase

            // After finish all sentences
            if (sentenceIndex === sentences.length) {
                sentenceIndex = 0;
                // currentSentence = sentences[sentenceIndex];
            }
        }
    }

    // Run this function again after a short delay
    const speed = isTyping ? 100 : 50; // delete faster than typing
    setTimeout(type, speed);
}

type(); // call the function:Simply run the animation