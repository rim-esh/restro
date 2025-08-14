// Fetch offers data from JSON
fetch('data/menu-data.json')
    .then(response => response.json())
    .then(data => {
        const offersData = data.offers;
        initOffers(offersData);
    })
    .catch(error => console.error('Error loading offers data:', error));

function initOffers(offersData) {
    const offersGrid = document.getElementById('offersGrid');
    
    offersData.forEach(offer => {
        const offerCard = document.createElement('div');
        offerCard.className = 'offer-card';
        offerCard.innerHTML = `
            <h3 class="offer-title">${offer.title}</h3>
            <p class="offer-desc">${offer.description}</p>
            <p class="offer-valid">Valid until: ${offer.validUntil}</p>
        `;
        offersGrid.appendChild(offerCard);
    });
}