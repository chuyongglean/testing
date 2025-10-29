/**
 * Main script for the professional landing page.
 * Handles dynamic features like animations, progress bar, and cookie consent.
 */
document.addEventListener('DOMContentLoaded', function() {

    // --- 1. Reading Progress Bar ---
    const progressBar = document.createElement('div');
    progressBar.id = 'progress-bar';
    document.body.prepend(progressBar);

    function updateProgressBar() {
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = (window.scrollY / totalHeight) * 100;
        progressBar.style.width = progress + '%';
    }

    // --- 2. Fade-in Elements on Scroll ---
    // Added '.food-teaser-section' to the selector to make the new teasers fade in.
    const fadeElements = document.querySelectorAll('.content-image, .comment-card, .key-takeaways, .main-cta-section, .food-teaser-section');
    
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const fadeInObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    fadeElements.forEach(el => fadeInObserver.observe(el));

    // --- 3. Cookie Consent Dialog Logic ---
    const cookieDialog = document.getElementById('cookie-consent-dialog');
    const acceptCookiesBtn = document.getElementById('accept-cookies-btn');

    // Function to show the cookie dialog
    function showCookieDialog() {
        // Check localStorage to see if cookies have already been accepted
        if (!localStorage.getItem('cookiesAccepted')) {
            // Use a timeout to delay the appearance, making it less intrusive
            setTimeout(() => {
                cookieDialog.classList.add('visible');
            }, 2000); // Show after 2 seconds
        }
    }
    
    // Function to hide the cookie dialog and save consent
    function acceptCookies() {
        // Save the user's consent in localStorage. The value can be anything.
        localStorage.setItem('cookiesAccepted', 'true');
        cookieDialog.classList.remove('visible');
    }

    // Add click event listener to the accept button
    if (acceptCookiesBtn) {
        acceptCookiesBtn.addEventListener('click', acceptCookies);
    }
    
    // --- Global Scroll Event Listener ---
    window.addEventListener('scroll', updateProgressBar);
    
    // --- Initial Function Calls on Page Load ---
    updateProgressBar();
    showCookieDialog();

});