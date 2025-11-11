function scrollToPets() {
    alert("Pets section coming next! 🐾");
}

// Sample pet database for AI matching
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
    }
];

// AI Matching Algorithm
function findAIMatch(userPreferences) {
    let matches = [];
    
    petsDatabase.forEach(pet => {
        let score = 0;
        let maxScore = 0;
        
        // Lifestyle matching
        maxScore += 25;
        if (userPreferences.lifestyle === "very-active" && pet.energy === "very-high") score += 25;
        else if (userPreferences.lifestyle === "moderately-active" && pet.energy === "high") score += 20;
        else if (userPreferences.lifestyle === "calm" && pet.energy === "low") score += 25;
        else score += 10;
        
        // Experience matching
        maxScore += 20;
        if (userPreferences.experience === pet.experience) score += 20;
        else if (userPreferences.experience === "experienced") score += 15;
        else score += 10;
        
        // Housing matching
        maxScore += 20;
        if (pet.housing.includes(userPreferences.housing)) score += 20;
        else score += 5;
        
        // Time matching
        maxScore += 15;
        if (userPreferences.time === pet.time) score += 15;
        else score += 8;
        
        // Calculate percentage
        const percentage = Math.round((score / maxScore) * 100);
        
        if (percentage >= 60) {  // Only show good matches
            matches.push({
                ...pet,
                matchPercentage: percentage
            });
        }
    });
    
    // Sort by match percentage
    return matches.sort((a, b) => b.matchPercentage - a.matchPercentage);
}

// Form submission handler
document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('aiMatchForm');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const userPreferences = {
                lifestyle: document.getElementById('lifestyle').value,
                experience: document.getElementById('experience').value,
                housing: document.getElementById('housing').value,
                time: document.getElementById('time').value,
                preferences: document.getElementById('preferences').value
            };
            
            const matches = findAIMatch(userPreferences);
            displayMatches(matches);
        });
    }
});

function displayMatches(matches) {
    const resultsDiv = document.getElementById('matchResults');
    const matchedPetsDiv = document.getElementById('matchedPets');
    
    if (matches.length === 0) {
        matchedPetsDiv.innerHTML = '<p>No perfect matches found yet, but don\'t worry! New pets arrive daily. Try adjusting your preferences.</p>';
    } else {
        matchedPetsDiv.innerHTML = matches.map(pet => `
            <div class="match-card" style="background: white; padding: 2rem; margin: 1rem; border-radius: 15px; box-shadow: 0 5px 15px rgba(0,0,0,0.1); text-align: left;">
                <div style="display: flex; align-items: center; margin-bottom: 1rem;">
                    <span style="font-size: 3rem; margin-right: 1rem;">${pet.emoji}</span>
                    <div>
                        <h4 style="color: #D84315; font-size: 1.5rem;">${pet.name}</h4>
                        <p style="color: #5D4037;">${pet.breed} • ${pet.age} • ${pet.size}</p>
                        <p style="color: #4CAF50; font-weight: bold;">Match: ${pet.matchPercentage}%</p>
                    </div>
                </div>
                <p style="color: #666; margin-bottom: 1rem;">Traits: ${pet.traits.join(', ')}</p>
                <button style="background: #4CAF50; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 25px; cursor: pointer;" onclick="meetPet('${pet.name}')">Meet ${pet.name}! 💕</button>
            </div>
        `).join('');
    }
    
    resultsDiv.style.display = 'block';
    resultsDiv.scrollIntoView({ behavior: 'smooth' });
}

function meetPet(petName) {
    alert(`Great choice! We'll help you meet ${petName}. A shelter coordinator will contact you soon! 🐾❤️`);
}

function scrollToPets() {
    document.querySelector('.ai-match-section').scrollIntoView({ behavior: 'smooth' });
}