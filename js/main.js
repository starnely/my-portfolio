// Toggling the hamburger
const navLinks = document.querySelector('.js-nav-links');

const hamburger = document.querySelector('.js-hamburger');
hamburger.addEventListener('click', ()=>{
    navLinks.classList.toggle('open');

    if(navLinks.classList.contains('open')){
        hamburger.textContent  = '✕';
    } else{
        hamburger.textContent = '☰';
    }
});