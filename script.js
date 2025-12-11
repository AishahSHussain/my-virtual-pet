const startScreen = document.querySelector(".start-screen");
const usernameInput = document.getElementById("player-name");
const petNameInput = document.getElementById('pet-name');
const petButtons = document.querySelectorAll(".pet-selection .buttons button");
const gameScreen = document.getElementById("game-screen");
const displayPlayerName = document.getElementById("display-username");
const displayPetName = document.getElementById("display-petname");
const alertMessage = document.getElementById("alert-message");

let selectedPet = ""; // Variable to store the selected pet
let petName = ""; // Variable to store the pet name
let hunger = 50; // Initial pet hunger level
let happiness = 50; // Initial pet happiness level
let energy = 50; // Initial pet energy level


petButtons.forEach(button => {
    button.addEventListener("click", () => {
        selectedPet = button.textContent;
        petButtons.forEach(btn => btn.classList.remove("selected"));
        button.classList.add("selected");

    });
});

// switch from start screen to game screen
const startButton = document.getElementById("start-button");
startButton.addEventListener("click", () => {
    const username = usernameInput.value;
    petName = petNameInput.value;

    if (username === "" || petName === "" || selectedPet === "") {
        alert("Please enter your name, pet name, and select a pet to start the game.");
        return;
    }
    displayPlayerName.textContent = username;
    displayPetName.textContent = petName;
    
    // Hide start screen and show game screen
    startScreen.classList.add("hidden");
    gameScreen.classList.remove("hidden");

    // Initial stats display
    updateStats();
    checkPetStatus();
});



// Stat display elements

const hungerDisplay = document.getElementById("hunger-level");
const happinessDisplay = document.getElementById("happiness-level");
const energyDisplay = document.getElementById("energy-level")

// action buttons

const feedButton = document.getElementById("feed-button");
const playButton = document.getElementById("play-button");
const sleepButton = document.getElementById("sleep-button");

// Update stats display

function updateStats() {
    hungerDisplay.textContent = hunger;
    happinessDisplay.textContent = happiness;
    energyDisplay.textContent = energy;
}

// show alerts messages based on pet status
function showAlert(message, color ="red") {
    alertMessage.textContent = message;
    alertMessage.style.backgroundColor = color;
    alertMessage.style.display = "block";
}

// hide alert message

function hideAlert() {
    alertMessage.textContent = "";
    alertMessage.style.display = "none";
}

function checkPetStatus() {
    if (hunger >= 80) {
        showAlert(`${petName} is very hungry! Please feed ${petName}.`);
    } else if (happiness <= 20) {
        showAlert(`${petName} is feeling sad! Please play with ${petName}.`);
    } else if (energy <= 20) {
        showAlert(`${petName} is very tired! Please let ${petName} sleep.`);
    } else {
        hideAlert();
    } 
}

feedButton.addEventListener("click",() => {
    if (hunger === 0) {
        showAlert(`${petName} is already full and doesn’t need to eat right now!`);
        return
    }

    hunger = Math.max(hunger - 10, 0);
    energy = Math.min(energy + 5, 100);

    hideAlert();
    updateStats();
    checkPetStatus();
});

playButton.addEventListener("click", () => {
    if (happiness === 100) {
        showAlert(`${petName} is already very happy and doesn’t need to play right now!`);
        return;
    }
    happiness = Math.min(happiness + 10, 100);
    energy = Math.max(energy - 15, 0);
    hunger = Math.min(hunger + 5, 100);


    hideAlert();
    updateStats();
    checkPetStatus();
});
sleepButton.addEventListener("click", () => {
    if (energy === 100) {
        showAlert(`${petName} is fully rested and doesn’t need to sleep!`);
        return;
    }
    energy = Math.min(energy + 20, 100); 
    hunger = Math.min(hunger + 10, 100); 
    happiness = Math.max(happiness - 5, 0);

    hideAlert();
    updateStats();
    checkPetStatus();
});