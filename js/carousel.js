// Fetch carousel data from JSON
fetch('data/menu-data.json')
    .then(response => response.json())
    .then(data => {
        const carouselData = data.carousel;
        initCarousel(carouselData);
    })
    .catch(error => console.error('Error loading carousel data:', error));

function initCarousel(carouselData) {
    const carouselInner = document.getElementById('carouselInner');
    const carouselIndicators = document.getElementById('carouselIndicators');
    let currentSlide = 0;

    // Create carousel items
    carouselData.forEach((item, index) => {
        // Create carousel item
        const carouselItem = document.createElement('div');
        carouselItem.className = 'carousel-item';
        carouselItem.innerHTML = `
            <img src="${item.image}" alt="${item.title}">
            <div class="carousel-caption">
                <h3>${item.title}</h3>
                <p>${item.description}</p>
            </div>
        `;
        carouselInner.appendChild(carouselItem);

        // Create indicator
        const indicator = document.createElement('div');
        indicator.className = 'indicator' + (index === 0 ? ' active' : '');
        indicator.dataset.index = index;
        indicator.addEventListener('click', () => goToSlide(index));
        carouselIndicators.appendChild(indicator);
    });

    // Set up event listeners for navigation buttons
    document.getElementById('prevBtn').addEventListener('click', () => navigate(-1));
    document.getElementById('nextBtn').addEventListener('click', () => navigate(1));

    // Auto-rotate slides every 5 seconds
    setInterval(() => navigate(1), 5000);

    function navigate(direction) {
        const newIndex = (currentSlide + direction + carouselData.length) % carouselData.length;
        goToSlide(newIndex);
    }

    function goToSlide(index) {
        currentSlide = index;
        carouselInner.style.transform = `translateX(-${index * 100}%)`;
        
        // Update active indicator
        document.querySelectorAll('.indicator').forEach((indicator, i) => {
            if (i === index) {
                indicator.classList.add('active');
            } else {
                indicator.classList.remove('active');
            }
        });
    }
}