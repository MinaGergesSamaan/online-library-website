document.addEventListener('DOMContentLoaded', function() {
    let slideIndex = 1;
    let slideInterval;
    
    // Initialize slideshow
    showSlides(slideIndex);
    
    // Auto-advance slides every 5 seconds
    function startSlideInterval() {
        slideInterval = setInterval(() => plusSlides(1), 5000);
    }
    startSlideInterval();
    
    // Pause on hover
    const slideshowContainer = document.querySelector('.slideshow-container');
    if (slideshowContainer) {
        slideshowContainer.addEventListener('mouseenter', () => {
            clearInterval(slideInterval);
        });
        
        // Resume when mouse leaves
        slideshowContainer.addEventListener('mouseleave', startSlideInterval);
    }
    
    // Next/previous controls
    window.plusSlides = function(n) {
        showSlides(slideIndex += n);
    }
    
    // Thumbnail image controls
    window.currentSlide = function(n) {
        showSlides(slideIndex = n);
    }
    
    function showSlides(n) {
        let i;
        let slides = document.getElementsByClassName("book-slide");
        let dots = document.getElementsByClassName("dot");
        
        if (n > slides.length) { slideIndex = 1 }
        if (n < 1) { slideIndex = slides.length }
        
        for (i = 0; i < slides.length; i++) {
            slides[i].style.display = "none";
        }
        
        for (i = 0; i < dots.length; i++) {
            dots[i].className = dots[i].className.replace(" active", "");
        }
        
        if (slides.length > 0) {
            slides[slideIndex-1].style.display = "block";
        }
        
        if (dots.length > 0) {
            dots[slideIndex-1].className += " active";
        }
    }
});