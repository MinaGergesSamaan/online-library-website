document.addEventListener('DOMContentLoaded',function(){

    const home = document.getElementById('index');
    const about = document.getElementById('about');
    const contact = document.getElementById('contact');
    const books = document.getElementById('books');
    const review = document.getElementById('review');

    home.addEventListener('click',function(){
        window.location.href='index.html';
    })

    about.addEventListener('click',function(){
        window.location.href='about-us.html';
    })

    contact.addEventListener('click',function(){
        window.location.href='contact-us.html';
    })

    books.addEventListener('click',function(){
        window.location.href='menu.html';
    })

    review.addEventListener('click',function(){
        window.location.href='review.html';
    })

});

document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.getElementById('hamburger');
    const navButtons = document.getElementById('navButtons');
    
    hamburger.addEventListener('click', function() {
        hamburger.classList.toggle('active');
        navButtons.classList.toggle('active');
    });
    
    // Close menu when a nav item is clicked (optional)
    const navItems = document.querySelectorAll('.navigate');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            hamburger.classList.remove('active');
            navButtons.classList.remove('active');
        });
    });
});
