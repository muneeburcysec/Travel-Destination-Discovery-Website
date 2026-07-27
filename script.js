// Destination Data: 20 Unique Locations with Active Web Photos
const destinations = [
    // --- MOUNTAINS (5) ---
    {
        id: 1,
        name: "Hunza Valley",
        location: "Gilgit-Baltistan",
        category: "Mountains",
        image: "https://loremflickr.com/600/400/hunza,mountain/all",
        description: "Famous for snow-capped peaks, Rakaposhi views, and ancient heritage sites.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Hunza+Valley+Gilgit+Baltistan"
    },
    {
        id: 2,
        name: "Skardu Valley",
        location: "Gilgit-Baltistan",
        category: "Mountains",
        image: "https://loremflickr.com/600/400/skardu,lake/all",
        description: "Gateway to K2, featuring serene lakes, cold deserts, and massive alpine valleys.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Skardu+Valley"
    },
    {
        id: 3,
        name: "Naran & Kaghan Valley",
        location: "Khyber Pakhtunkhwa",
        category: "Mountains",
        image: "https://loremflickr.com/600/400/naran,valley/all",
        description: "Lush green alpine valleys home to the legendary Saif-ul-Maluk Lake.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Naran+Kaghan+Valley"
    },
    {
        id: 4,
        name: "Swat Valley",
        location: "Khyber Pakhtunkhwa",
        category: "Mountains",
        image: "https://loremflickr.com/600/400/swat,river/all",
        description: "Known as the Switzerland of the East, boasting scenic rivers and pine forests.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Swat+Valley"
    },
    {
        id: 5,
        name: "Naltar Valley",
        location: "Gilgit-Baltistan",
        category: "Mountains",
        image: "https://loremflickr.com/600/400/naltar,alpine/all",
        description: "Renowned for its dramatic colorful lakes, pine forests, and winter ski slopes.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Naltar+Valley"
    },

    // --- HISTORICAL (5) ---
    {
        id: 6,
        name: "Badshahi Mosque",
        location: "Lahore, Punjab",
        category: "Historical",
        image: "https://loremflickr.com/600/400/mosque,lahore/all",
        description: "Grand Mughal-era mosque built with iconic red sandstone and white marble.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Badshahi+Mosque+Lahore"
    },
    {
        id: 7,
        name: "Mohenjo-daro",
        location: "Larkana, Sindh",
        category: "Historical",
        image: "https://loremflickr.com/600/400/ruins,archaeology/all",
        description: "Ancient UNESCO World Heritage site from the Indus Valley Civilization.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Mohenjo+daro"
    },
    {
        id: 8,
        name: "Rohtas Fort",
        location: "Jhelum, Punjab",
        category: "Historical",
        image: "https://loremflickr.com/600/400/fortress,castle/all",
        description: "16th-century fortress constructed by Sher Shah Suri with monumental gates.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Rohtas+Fort+Jhelum"
    },
    {
        id: 9,
        name: "Taxila Ruins",
        location: "Taxila, Punjab",
        category: "Historical",
        image: "https://loremflickr.com/600/400/stupa,ancient/all",
        description: "Ancient Gandhara archaeological treasure featuring Buddhist stupas and relics.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Taxila+Ruins"
    },
    {
        id: 10,
        name: "Derawar Fort",
        location: "Bahawalpur, Punjab",
        category: "Historical",
        image: "https://loremflickr.com/600/400/fort,desert/all",
        description: "Massive square fortress featuring 40 towering bastions in the Cholistan Desert.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Derawar+Fort"
    },

    // --- BEACHES (5) ---
    {
        id: 11,
        name: "Gwadar Beach",
        location: "Gwadar, Balochistan",
        category: "Beaches",
        image: "https://loremflickr.com/600/400/gwadar,coast/all",
        description: "Pristine, untouched coastlines facing the Arabian Sea with hammerhead cliffs.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Gwadar+Beach"
    },
    {
        id: 12,
        name: "Ormara Beach",
        location: "Ormara, Balochistan",
        category: "Beaches",
        image: "https://loremflickr.com/600/400/beach,ocean/all",
        description: "A breathtaking coastal town where clear blue waters meet the Makran Coastal Highway.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Ormara+Beach"
    },
    {
        id: 13,
        name: "Astola Island",
        location: "Pasni, Balochistan",
        category: "Beaches",
        image: "https://loremflickr.com/600/400/island,turquoise/all",
        description: "Pakistan's largest uninhabited offshore island, famous for turquoise diving waters.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Astola+Island"
    },
    {
        id: 14,
        name: "Hawke's Bay",
        location: "Karachi, Sindh",
        category: "Beaches",
        image: "https://loremflickr.com/600/400/sandy,beach/all",
        description: "Popular sandy beach in Karachi, renowned for nesting Green Sea Turtles.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Hawkes+Bay+Karachi"
    },
    {
        id: 15,
        name: "French Beach",
        location: "Karachi, Sindh",
        category: "Beaches",
        image: "https://loremflickr.com/600/400/rocky,beach/all",
        description: "Rocky beach cove offering scuba diving, surfing, and private beach houses.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=French+Beach+Karachi"
    },

    // --- ADVENTURE (5) ---
    {
        id: 16,
        name: "Fairy Meadows & Nanga Parbat",
        location: "Diamer, Gilgit-Baltistan",
        category: "Adventure",
        image: "https://loremflickr.com/600/400/meadow,mountain/all",
        description: "Trek to the base camp of the Killer Mountain through dense alpine forests.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Fairy+Meadows"
    },
    {
        id: 17,
        name: "Babusar Top Pass",
        location: "Khyber Pakhtunkhwa / GB",
        category: "Adventure",
        image: "https://loremflickr.com/600/400/mountain,pass/all",
        description: "High mountain pass standing at 13,691 ft, offering thrilling road-trip drives.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Babusar+Top"
    },
    {
        id: 18,
        name: "Katpana Cold Desert",
        location: "Skardu, Gilgit-Baltistan",
        category: "Adventure",
        image: "https://loremflickr.com/600/400/cold,desert/all",
        description: "One of the highest cold deserts in the world, famous for quad biking and sand dunes.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Katpana+Desert+Skardu"
    },
    {
        id: 19,
        name: "Hingol National Park",
        location: "Lasbela, Balochistan",
        category: "Adventure",
        image: "https://loremflickr.com/600/400/canyon,rock/all",
        description: "Features active mud volcanoes, rock formations, and wild wildlife safaris.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Hingol+National+Park"
    },
    {
        id: 20,
        name: "Deosai National Park",
        location: "Skardu, Gilgit-Baltistan",
        category: "Adventure",
        image: "https://loremflickr.com/600/400/plateau,plain/all",
        description: "The 'Land of Giants'—the second-highest alpine plateau in the world.",
        mapUrl: "https://www.google.com/maps/search/?api=1&query=Deosai+National+Park"
    }
];

// DOM Elements
const destinationGrid = document.getElementById('destinationGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const searchInput = document.getElementById('searchInput');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

// Render Destinations
function displayDestinations(items) {
    if (!destinationGrid) return;

    if (items.length === 0) {
        destinationGrid.innerHTML = `<p style="grid-column: 1/-1; text-align: center; font-weight: 500;">No locations found matching your search.</p>`;
        return;
    }

    destinationGrid.innerHTML = items.map(item => `
        <div class="card">
            <a href="${item.mapUrl}" target="_blank" title="Click to view ${item.name} on Google Maps">
                <div class="img-container">
                    <img 
                        src="${item.image}" 
                        alt="${item.name}" 
                        loading="lazy" 
                        referrerpolicy="no-referrer"
                    >
                    <span class="map-badge"><i class="fa-solid fa-map-location-dot"></i> View on Map</span>
                </div>
            </a>
            <div class="card-body">
                <h3 class="card-title">${item.name}</h3>
                <p class="card-location"><i class="fa-solid fa-location-dot"></i> <strong>Location:</strong> ${item.location}</p>
                <p class="card-desc">${item.description}</p>
                <a href="${item.mapUrl}" target="_blank" class="card-btn">Open Map Directions</a>
            </div>
        </div>
    `).join('');
}

// Initial Render
displayDestinations(destinations);

// Category Filtering
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        filterBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const category = btn.getAttribute('data-category');
        if (category === 'all') {
            displayDestinations(destinations);
        } else {
            const filtered = destinations.filter(dest => dest.category === category);
            displayDestinations(filtered);
        }
    });
});

// Search Input Filtering
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const filtered = destinations.filter(dest => 
            dest.name.toLowerCase().includes(searchTerm) || 
            dest.location.toLowerCase().includes(searchTerm) ||
            dest.category.toLowerCase().includes(searchTerm)
        );
        displayDestinations(filtered);
    });
}

// Mobile Menu Toggle
if (menuBtn && navLinks) {
    menuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
    });
}