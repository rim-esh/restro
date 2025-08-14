const SHEET_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSyGOxUKho4hYprMsCWCn5VlFoz3CxbX9ICM_nMY4efYKEdvH3wGfKw6-bhl_IQhqFBQjgA_N8UyYxz/pub?gid=0&single=true&output=csv';


async function fetchMenuData() {
    try {
        const response = await fetch(SHEET_URL);
        const csvData = await response.text();
        return parseCSV(csvData);
    } catch (error) {
        console.error('Error loading menu data:', error);
        return [];
    }
}

function parseCSV(csv) {
    const lines = csv.split('\n');
    const headers = lines[0].split(',');
    return lines.slice(1).map(line => {
        const values = line.split(',');
        return headers.reduce((obj, header, i) => {
            obj[header.trim()] = values[i] ? values[i].trim() : '';
            return obj;
        }, {});
    });
}


// Initialize menu with Google Sheets data
fetchMenuData().then(data => {
    menuData = data.map(item => ({
        ...item,
        price: parseFloat(item.price),
        id: parseInt(item.id)
    }));
    initMenu();
});


let menuData = [];

// Fetch menu data from JSON
fetch('data/menu-data.json')
    .then(response => response.json())
    .then(data => {
        menuData = data.menu;
        initMenu();
    })
    .catch(error => console.error('Error loading menu data:', error));

function initMenu() {
    renderMenuItems(menuData);

    // Set up event listeners for filters
    document.getElementById('search').addEventListener('input', filterMenu);
    document.getElementById('category').addEventListener('change', filterMenu);
    document.getElementById('price').addEventListener('change', filterMenu);
    document.getElementById('sort').addEventListener('change', filterMenu);
}

function renderMenuItems(items) {
    const menuGrid = document.getElementById('menuGrid');
    menuGrid.innerHTML = '';

    if (items.length === 0) {
        menuGrid.innerHTML = '<p class="no-results">No items match your search criteria.</p>';
        return;
    }

    items.forEach(item => {
        const menuItem = document.createElement('div');
        menuItem.className = 'menu-item';
        menuItem.innerHTML = `
            <div class="menu-item-img">
                <img src="${item.image}" alt="${item.name}">
            </div>
            <div class="menu-item-content">
                <div class="menu-item-header">
                    <h3 class="menu-item-title">${item.name}</h3>
                    <span class="menu-item-price">NPR. ${item.price.toFixed(2)}</span>
                </div>
                <span class="menu-item-category">${getCategoryName(item.category)}</span>
                <p class="menu-item-description">${item.description}</p>
            </div>
        `;
        menuGrid.appendChild(menuItem);
    });
}

function getCategoryName(category) {
    const categories = {
        'nepali': 'Nepali',
        'indian': 'Indian',
        'chinese': 'Chinese',
        'continental': 'Continental',
        'combo': 'Combo Set'
    };
    return categories[category] || category;
}

function filterMenu() {
    const searchTerm = document.getElementById('search').value.toLowerCase();
    const categoryFilter = document.getElementById('category').value;
    const priceFilter = document.getElementById('price').value;
    const sortOption = document.getElementById('sort').value;

    let filteredItems = menuData.filter(item => {
        // Search filter
        const matchesSearch = item.name.toLowerCase().includes(searchTerm) || 
                             item.description.toLowerCase().includes(searchTerm);
        
        // Category filter
        const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
        
        // Price filter
        let matchesPrice = true;
        if (priceFilter !== 'all') {
            const [min, max] = priceFilter.split('-').map(Number);
            if (priceFilter.endsWith('+')) {
                matchesPrice = item.price >= 30;
            } else {
                matchesPrice = item.price >= min && item.price <= max;
            }
        }
        
        return matchesSearch && matchesCategory && matchesPrice;
    });

    // Sort items
    filteredItems = sortItems(filteredItems, sortOption);

    renderMenuItems(filteredItems);
}

function sortItems(items, sortOption) {
    switch (sortOption) {
        case 'price-asc':
            return [...items].sort((a, b) => a.price - b.price);
        case 'price-desc':
            return [...items].sort((a, b) => b.price - a.price);
        case 'name-asc':
            return [...items].sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return [...items].sort((a, b) => b.name.localeCompare(a.name));
        default:
            return items;
    }
}