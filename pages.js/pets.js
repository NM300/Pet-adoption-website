// Import the pets database from the main script
// We'll expand the existing database a bit
const petsDatabase = [
    {
        id: 1,
        name: "Luna",
        type: "Dog",
        breed: "Golden Retriever",
        age: "Adult",
        size: "Large",
        energy: "high",
        experience: "beginner",
        housing: ["house-small", "house-large", "farm"],
        time: "moderate",
        traits: ["friendly", "good-with-kids", "energetic"],
        emoji: "🐕"
    },
    {
        id: 2,
        name: "Whiskers",
        type: "Cat",
        breed: "Persian",
        age: "Young",
        size: "Medium",
        energy: "low",
        experience: "beginner",
        housing: ["apartment", "house-small", "house-large"],
        time: "minimal",
        traits: ["calm", "affectionate", "indoor"],
        emoji: "🐱"
    },
    {
        id: 3,
        name: "Max",
        type: "Dog",
        breed: "Labrador",
        age: "Puppy",
        size: "Large",
        energy: "very-high",
        experience: "some",
        housing: ["house-large", "farm"],
        time: "lots",
        traits: ["playful", "trainable", "high-energy"],
        emoji: "🐶"
    },
    {
        id: 4,
        name: "Shadow",
        type: "Cat",
        breed: "Maine Coon",
        age: "Senior",
        size: "Large",
        energy: "low",
        experience: "experienced",
        housing: ["apartment", "house-small", "house-large"],
        time: "minimal",
        traits: ["gentle", "quiet", "low-maintenance"],
        emoji: "🐈‍⬛"
    },
    {
        id: 5,
        name: "Buddy",
        type: "Dog",
        breed: "Beagle",
        age: "Adult",
        size: "Medium",
        energy: "moderate",
        experience: "beginner",
        housing: ["apartment", "house-small", "house-large"],
        time: "moderate",
        traits: ["friendly", "loyal", "good-with-kids"],
        emoji: "🐕‍🦺"
    },
    {
        id: 6,
        name: "Mittens",
        type: "Cat",
        breed: "Tabby",
        age: "Young",
        size: "Small",
        energy: "moderate",
        experience: "beginner",
        housing: ["apartment", "house-small"],
        time: "minimal",
        traits: ["playful", "curious", "independent"],
        emoji: "🐱"
    },
    {
        id: 7,
        name: "Rocky",
        type: "Dog",
        breed: "German Shepherd",
        age: "Adult",
        size: "Large",
        energy: "high",
        experience: "experienced",
        housing: ["house-large", "farm"],
        time: "lots",
        traits: ["protective", "loyal", "intelligent"],
        emoji: "🐕‍🦺"
    },
    {
        id: 8,
        name: "Princess",
        type: "Cat",
        breed: "Siamese",
        age: "Adult",
        size: "Medium",
        energy: "moderate",
        experience: "some",
        housing: ["apartment", "house-small", "house-large"],
        time: "moderate",
        traits: ["vocal", "social", "intelligent"],
        emoji: "🐱"
    }
];

let currentPets = [...petsDatabase];

// Display pets function
function displayPets(pets) {
    const grid = document.getElementById('petsGrid');
    const noResults = document.getElementById('noResults');
    const resultsCount = document.getElementById('resultsCount');
    
    if (pets.length === 0) {
        grid.innerHTML = '';
        noResults.style.display = 'block';
        resultsCount.textContent = 'No pets found';
        return;
    }
    
    noResults.style.display = 'none';
    resultsCount.textContent = `Showing ${pets.length} pet${pets.length !== 1 ? 's' : ''}`;
    
    grid.innerHTML = pets.map(pet => `
        <div class="pet-card" onclick="showPetDetails(${pet.id})">
            <div class="pet-image">${pet.emoji}</div>
            <div class="pet-info">
                <div class="pet-header">
                    <h3 class="pet-name">${pet.name}</h3>
                    <span class="pet-age">${pet.age}</span>
                </div>
                <div class="pet-details">
                    <span class="pet-breed">${pet.breed}</span> • ${pet.size} ${pet.type}
                </div>
                <div class="pet-traits">
                    ${pet.traits.slice(0, 3).map(trait => `<span class="trait-tag">${trait}</span>`).join('')}
                </div>
                <div class="pet-actions">
                    <button class="btn-primary">Meet ${pet.name}</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Simple filter function
function applyFilters() {
    const searchTerm = document.getElementById('searchInput').value.toLowerCase().trim();
    const typeFilter = document.getElementById('typeFilter').value;
    const sizeFilter = document.getElementById('sizeFilter').value;
    const ageFilter = document.getElementById('ageFilter').value;
    const energyFilter = document.getElementById('energyFilter').value;
    
    let filtered = petsDatabase.filter(pet => {
        // Search filter
        const matchesSearch = !searchTerm || 
            pet.name.toLowerCase().includes(searchTerm) ||
            pet.breed.toLowerCase().includes(searchTerm) ||
            pet.traits.some(trait => trait.toLowerCase().includes(searchTerm));
        
        // Dropdown filters
        const matchesType = !typeFilter || pet.type === typeFilter;
        const matchesSize = !sizeFilter || pet.size === sizeFilter;
        const matchesAge = !ageFilter || pet.age === ageFilter;
        const matchesEnergy = !energyFilter || pet.energy === energyFilter;
        
        return matchesSearch && matchesType && matchesSize && matchesAge && matchesEnergy;
    });
    
    currentPets = filtered;
    displayPets(filtered);
}

// Show pet details modal
function showPetDetails(petId) {
    const pet = petsDatabase.find(p => p.id === petId);
    if (!pet) return;
    
    const modal = document.getElementById('petModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
        <div class="modal-pet-image">${pet.emoji}</div>
        <div class="modal-pet-info">
            <h2>${pet.name}</h2>
            <div class="modal-pet-details">
                <div class="detail-item">
                    <span class="detail-label">Breed</span>
                    <span class="detail-value">${pet.breed}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Age</span>
                    <span class="detail-value">${pet.age}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Size</span>
                    <span class="detail-value">${pet.size}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Energy</span>
                    <span class="detail-value">${pet.energy}</span>
                </div>
            </div>
            <div class="pet-traits">
                ${pet.traits.map(trait => `<span class="trait-tag">${trait}</span>`).join('')}
            </div>
            <div class="pet-actions" style="margin-top: 2rem;">
                <button class="btn-primary" onclick="adoptPet('${pet.name}')">Adopt ${pet.name}</button>
                <button class="btn-secondary" onclick="closeModal()">Close</button>
            </div>
        </div>
    `;
    
    modal.style.display = 'block';
}

// Clear filters
function clearAllFilters() {
    document.getElementById('searchInput').value = '';
    document.getElementById('typeFilter').value = '';
    document.getElementById('sizeFilter').value = '';
    document.getElementById('ageFilter').value = '';
    document.getElementById('energyFilter').value = '';
    displayPets(petsDatabase);
}

// Close modal
function closeModal() {
    document.getElementById('petModal').style.display = 'none';
}

// Adopt pet
function adoptPet(petName) {
    alert(`Great choice! We'll help you adopt ${petName}. A coordinator will contact you soon! 🐾❤️`);
    closeModal();
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    displayPets(petsDatabase);
    
    // Add event listeners
    document.getElementById('searchInput').addEventListener('input', applyFilters);
    document.getElementById('typeFilter').addEventListener('change', applyFilters);
    document.getElementById('sizeFilter').addEventListener('change', applyFilters);
    document.getElementById('ageFilter').addEventListener('change', applyFilters);
    document.getElementById('energyFilter').addEventListener('change', applyFilters);
    document.getElementById('clearFilters').addEventListener('click', clearAllFilters);
    
    // Modal close events
    document.getElementById('closeModal').addEventListener('click', closeModal);
    window.addEventListener('click', function(event) {
        if (event.target === document.getElementById('petModal')) {
            closeModal();
        }
    });
});