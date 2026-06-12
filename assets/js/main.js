/**
 * Main JavaScript for Portfolio
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Terminal Typing Effect
    const typeTarget = document.getElementById('hero-type');
    const texts = [
        "A Cloud & DevOps Engineer.",
        "Passionate about Automating Infrastructure.",
        "Building Scalable & Resilient Systems.",
        "Troubleshooting Linux Environments."
    ];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingDelay = 100;

    function typeEffect() {
        const currentText = texts[textIndex];
        
        if (isDeleting) {
            typeTarget.textContent = currentText.substring(0, charIndex - 1);
            charIndex--;
            typingDelay = 50; // Faster deleting
        } else {
            typeTarget.textContent = currentText.substring(0, charIndex + 1);
            charIndex++;
            typingDelay = 100; // Normal typing
        }

        if (!isDeleting && charIndex === currentText.length) {
            // End of string, pause before deleting
            isDeleting = true;
            typingDelay = 2000;
        } else if (isDeleting && charIndex === 0) {
            // Deleted entirely, move to next string
            isDeleting = false;
            textIndex = (textIndex + 1) % texts.length;
            typingDelay = 500; // Pause before typing next
        }

        setTimeout(typeEffect, typingDelay);
    }
    
    // Start typing effect
    setTimeout(typeEffect, 1000);


    // 2. Scroll Reveal Animations
    const sections = document.querySelectorAll('.section');
    
    // Add reveal class to all sections
    sections.forEach(sec => {
        sec.classList.add('reveal');
    });

    function reveal() {
        var windowHeight = window.innerHeight;
        var elementVisible = 150;

        sections.forEach(sec => {
            var elementTop = sec.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                sec.classList.add("active");
            }
        });
    }

    // Trigger reveal on scroll and load
    window.addEventListener("scroll", reveal);
    reveal();

    // 3. Navbar Sticky Effect / Active Link
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if(window.scrollY > 50) {
            navbar.style.boxShadow = "0 10px 30px -10px rgba(0,0,0,0.5)";
            navbar.style.background = "rgba(5, 5, 10, 0.95)";
        } else {
            navbar.style.boxShadow = "none";
            navbar.style.background = "rgba(5, 5, 10, 0.85)";
        }
    });

    // 4. Mobile Menu toggle (Simple alert for now, can be expanded)
    const hamburger = document.querySelector('.hamburger');
    hamburger.addEventListener('click', () => {
        alert('Mobile menu clicked. In a full version, this would slide out a menu drawer.');
    });

    // Add subtle hover effects for glass panels
    const glassPanels = document.querySelectorAll('.glass-panel');
    glassPanels.forEach(panel => {
        panel.addEventListener('mousemove', (e) => {
            const rect = panel.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            // Subtle radial gradient following mouse
            panel.style.background = `
                radial-gradient(
                    circle at ${x}px ${y}px, 
                    rgba(64, 224, 208, 0.05) 0%, 
                    rgba(18, 22, 36, 0.6) 50%
                )
            `;
        });
        
        panel.addEventListener('mouseleave', () => {
            panel.style.background = 'rgba(18, 22, 36, 0.6)';
        });
    });
});
