

const counters = document.querySelectorAll('.counter');
const servicesSection = document.getElementById('services');
let countersStarted = false;


function startCounter(counter) {
    const target = +counter.getAttribute('data-target');
    const step = target / 100; 

    const updateCounter = () => {
        const value = +counter.innerText;

        if (value < target) {
            
            counter.innerText = Math.ceil(value + step); 
            setTimeout(updateCounter, 25); 
        } else {
            counter.innerText = target;
        }
    };
    updateCounter();
}


function checkServicesVisibility() {
    const rect = servicesSection.getBoundingClientRect();
    
    if (rect.top < window.innerHeight && rect.bottom >= 0 && !countersStarted) {
        counters.forEach(startCounter);
        countersStarted = true;
    }
}


function revealOnScroll() {
    const reveals = document.querySelectorAll('.reveal');

    for (let i = 0; i < reveals.length; i++) {
        const windowHeight = window.innerHeight;
        const revealTop = reveals[i].getBoundingClientRect().top;
        const revealPoint = 150; 

        if (revealTop < windowHeight - revealPoint) {
            reveals[i].classList.add('active');
        } else {
; 
        }
    }
}


window.addEventListener('scroll', () => {
    revealOnScroll();
    checkServicesVisibility();
});


window.addEventListener('load', () => {
    revealOnScroll(); 
    checkServicesVisibility();
});
document.getElementById('sendBtn').addEventListener('click', function() { 
    alert('Encaminhada para o chefe tecomi-ontem(nossso chefe de origem chinesa)MUito obrigado!');
});