document.addEventListener('DOMContentLoaded', () => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReducedMotion) {
        // Scroll-based animations for articles
        const articles = document.querySelectorAll('article');
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate__animated', 'animate__fadeInUp');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        articles.forEach((article) => observer.observe(article));
    }

    // Alert for "Read More" links
    document.querySelectorAll('.read-more').forEach((link) => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            alert('Full article coming soon! stay tuned');
        });
    });
});