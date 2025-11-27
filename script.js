const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.remove('hidden');
            entry.target.style.opacity = '1';
        } 
    });
}, {
    threshold: 0.1 
});

const workSection = document.getElementById('work');
const contactSection = document.getElementById('contact');

observer.observe(workSection);
observer.observe(contactSection);

