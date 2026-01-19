// ===================================
// NEWS PAGE FUNCTIONALITY
// ===================================

document.addEventListener('DOMContentLoaded', function() {
    // ===================================
    // NEWS FILTER FUNCTIONALITY
    // ===================================
    const newsFilter = document.getElementById('newsFilter');
    const newsCards = document.querySelectorAll('.news-card');

    if (newsFilter) {
        newsFilter.addEventListener('change', function() {
            const selectedYear = this.value;
            
            newsCards.forEach(card => {
                const cardYear = card.getAttribute('data-year');
                
                if (selectedYear === 'all' || cardYear === selectedYear) {
                    card.style.display = 'block';
                    // Trigger reflow
                    card.offsetHeight;
                    card.style.opacity = '1';
                    card.style.transform = 'translateY(0)';
                } else {
                    card.style.opacity = '0';
                    card.style.transform = 'translateY(20px)';
                    setTimeout(() => {
                        card.style.display = 'none';
                    }, 300);
                }
            });
        });
    }

    // ===================================
    // READ MORE FUNCTIONALITY
    // ===================================
    const readMoreButtons = document.querySelectorAll('.read-more-news');

    readMoreButtons.forEach(button => {
        button.addEventListener('click', function() {
            const isExpanded = this.getAttribute('data-expanded') === 'true';
            
            if (isExpanded) {
                this.setAttribute('data-expanded', 'false');
                this.innerHTML = 'Read More <i class="fas fa-chevron-down"></i>';
            } else {
                this.setAttribute('data-expanded', 'true');
                this.innerHTML = 'Read Less <i class="fas fa-chevron-up"></i>';
                
                // Scroll to the expanded content smoothly
                setTimeout(() => {
                    const newsCard = this.closest('.news-card');
                    const cardTop = newsCard.offsetTop;
                    window.scrollTo({
                        top: cardTop - 100,
                        behavior: 'smooth'
                    });
                }, 100);
            }
        });
    });

    // ===================================
    // HIGHLIGHT LATEST NEWS
    // ===================================
    const latestNews = document.querySelector('.latest-news');
    if (latestNews) {
        latestNews.style.border = '2px solid var(--secondary-color)';
    }

    // ===================================
    // ANIMATE NEWS CARDS ON SCROLL
    // ===================================
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const newsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Initial setup for animation
    newsCards.forEach((card, index) => {
        // Skip animation setup for cards that are already visible
        if (!card.classList.contains('scroll-animate')) {
            card.style.opacity = '0';
            card.style.transform = 'translateY(30px)';
            card.style.transition = `all 0.6s ease ${index * 0.1}s`;
        }
        newsObserver.observe(card);
    });

    // ===================================
    // AUTO-UPDATE NEWS COUNT
    // ===================================
    function updateNewsCount() {
        const selectedYear = newsFilter ? newsFilter.value : 'all';
        let visibleCount = 0;

        newsCards.forEach(card => {
            const cardYear = card.getAttribute('data-year');
            if (selectedYear === 'all' || cardYear === selectedYear) {
                visibleCount++;
            }
        });

        // You can display this count somewhere if needed
        console.log(`Showing ${visibleCount} news article(s)`);
    }

    updateNewsCount();

    // ===================================
    // SHARE NEWS FUNCTIONALITY (Optional)
    // ===================================
    function shareNews(newsTitle, newsUrl) {
        if (navigator.share) {
            navigator.share({
                title: newsTitle,
                text: `Check out this news from Cambodia Green Campaign: ${newsTitle}`,
                url: newsUrl
            }).catch(err => console.log('Error sharing:', err));
        } else {
            // Fallback: Copy link to clipboard
            navigator.clipboard.writeText(newsUrl).then(() => {
                showToast('Link copied to clipboard!');
            });
        }
    }
});
