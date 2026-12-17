 document.addEventListener('DOMContentLoaded', function() {
            // Get all filter elements
            const genreFilter = document.getElementById('genre');
            const authorFilter = document.getElementById('author');
            const releaseFilter = document.getElementById('release-date');
            const applyBtn = document.querySelector('.apply-btn');
            const resetBtn = document.querySelector('.reset-btn');
            const bookCards = document.querySelectorAll('.book-card');
            
            // Apply filters when Apply button is clicked
            applyBtn.addEventListener('click', applyFilters);
            
            // Reset filters when Reset button is clicked
            resetBtn.addEventListener('click', resetFilters);
            
            // Read More functionality
            document.querySelectorAll('.read-more-btn').forEach(button => {
                button.addEventListener('click', function() {
                    const description = this.previousElementSibling;
                    description.classList.toggle('expanded');
                    this.textContent = description.classList.contains('expanded') ? 'Read Less' : 'Read More';
                });
            });
            
            function applyFilters() {
                const selectedGenre = genreFilter.value;
                const selectedAuthor = authorFilter.value;
                const selectedRelease = releaseFilter.value;
                
                // Convert year range to min and max years
                let minYear = 0;
                let maxYear = new Date().getFullYear();
                
                if (selectedRelease) {
                    const yearRange = selectedRelease.split('-');
                    if (yearRange.length === 2) {
                        minYear = parseInt(yearRange[0]);
                        maxYear = parseInt(yearRange[1]);
                    } else if (selectedRelease === 'before-1980') {
                        maxYear = 1979;
                    }
                }
                
                // Filter books
                bookCards.forEach(book => {
                    const bookGenre = book.getAttribute('data-genre');
                    const bookAuthor = book.getAttribute('data-author');
                    const bookYear = parseInt(book.getAttribute('data-year'));
                    
                    // Check if book matches all selected filters
                    const genreMatch = !selectedGenre || bookGenre === selectedGenre;
                    const authorMatch = !selectedAuthor || bookAuthor === selectedAuthor;
                    const yearMatch = !selectedRelease || (bookYear >= minYear && bookYear <= maxYear);
                    
                    if (genreMatch && authorMatch && yearMatch) {
                        book.classList.remove('hidden');
                    } else {
                        book.classList.add('hidden');
                    }
                });
                
                // Show message if no books match
                const visibleBooks = document.querySelectorAll('.book-card:not(.hidden)');
                if (visibleBooks.length === 0) {
                    alert('No books match your selected filters. Please try different criteria.');
                }
            }
            
            function resetFilters() {
                // Reset all select elements
                genreFilter.selectedIndex = 0;
                authorFilter.selectedIndex = 0;
                releaseFilter.selectedIndex = 0;

                // Show all books
                bookCards.forEach(book => {
                    book.classList.remove('hidden');
                });
            }
        
        });
