document.addEventListener("DOMContentLoaded", () => {
    
    const buttons = document.querySelectorAll('.contact-btn');

    // 1. Initial Load Animation (Pop in one by one)
    buttons.forEach((btn, index) => {
        btn.style.opacity = "0";
        btn.style.transform = "translateY(20px)";
        
        setTimeout(() => {
            btn.style.transition = "all 0.5s ease-out";
            btn.style.opacity = "1";
            btn.style.transform = "translateY(0)";
        }, 100 * index); // Staggered effect
    });

    // 2. Magnetic Effect (Button follows mouse slightly)
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;

            // Move button slightly towards mouse
            btn.style.transform = `translate(${x * 0.1}px, ${y * 0.1}px) scale(1.05)`;
        });

        btn.addEventListener('mouseleave', () => {
            // Reset position when mouse leaves
            btn.style.transform = `translate(0, 0) scale(1)`;
        });
    });
});