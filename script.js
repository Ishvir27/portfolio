document.addEventListener("DOMContentLoaded", () => {
    
    /* --- 1. Typewriter Effect --- */
    const textArray = [
        "Passionate about building scalable web applications.",
        "Crafting responsive UIs with modern frameworks.",
        "Turning complex data into visual stories with Tableau."
    ];
    let arrayIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const typingSpeed = 50; 
    const erasingSpeed = 30;
    const delayBetweenPhrases = 2000;
    
    const typewriterElement = document.getElementById("typewriter");

    function type() {
        const currentString = textArray[arrayIndex];
        
        if (isDeleting) {
            // Remove a character
            typewriterElement.textContent = currentString.substring(0, charIndex - 1);
            charIndex--;
        } else {
            // Add a character
            typewriterElement.textContent = currentString.substring(0, charIndex + 1);
            charIndex++;
        }

        // Logic for typing, pausing, erasing, and switching strings
        let typeTimeout = isDeleting ? erasingSpeed : typingSpeed;

        if (!isDeleting && charIndex === currentString.length) {
            // Pause at the end of the phrase
            typeTimeout = delayBetweenPhrases;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            // Move to the next string in the array
            arrayIndex = (arrayIndex + 1) % textArray.length;
            typeTimeout = 500; // brief pause before typing next phrase
        }

        setTimeout(type, typeTimeout);
    }
    
    // Initialize the typing effect after a short delay
    setTimeout(type, 1000);


    /* --- 2. Dynamic Scroll Reveal Animation --- */
    // Select all elements that have the 'reveal' class
    const reveals = document.querySelectorAll('.reveal');

    // Create an Intersection Observer to handle the trigger
    const revealOptions = {
        threshold: 0.15, // Trigger when 15% of the element is visible
        rootMargin: "0px 0px -50px 0px" 
    };

    const revealObserver = new IntersectionObserver(function(entries, observer) {
        entries.forEach(entry => {
            if (!entry.isIntersecting) {
                return; // Element is out of view
            } else {
                // Add the 'active' class to trigger CSS transition
                entry.target.classList.add('active');
                // Optional: Stop observing once revealed if you only want it to happen once
                observer.unobserve(entry.target);
            }
        });
    }, revealOptions);

    // Apply the observer to all reveal elements
    reveals.forEach(reveal => {
        revealObserver.observe(reveal);
    });

});