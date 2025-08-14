function initQRCodes() {
    const qrContainer = document.getElementById('qrContainer');
    
    for (let i = 1; i <= 10; i++) {
        const qrCard = document.createElement('div');
        qrCard.className = 'qr-card';
        
        const qrCodeDiv = document.createElement('div');
        qrCodeDiv.className = 'qr-code';
        qrCodeDiv.id = `qrCode${i}`;
        
        qrCard.innerHTML = `
            <h3 class="qr-title">Table ${i}</h3>
        `;
        qrCard.appendChild(qrCodeDiv);
        qrContainer.appendChild(qrCard);
        
        // Generate QR code
        const currentUrl = window.location.href.split('#')[0];
        new QRCode(qrCodeDiv, {
            text: `${currentUrl}#table${i}`,
            width: 150,
            height: 150
        });
    }
}

// Initialize QR codes when DOM is loaded
document.addEventListener('DOMContentLoaded', initQRCodes);