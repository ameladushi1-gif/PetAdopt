let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

function saveFavorites() {
    localStorage.setItem("favorites", JSON.stringify(favorites));
}



let favoriteButtons = document.querySelectorAll(".favorite-btn");

favoriteButtons.forEach(function(button) {

    let petName = button.getAttribute("data-pet");



    if (favorites.includes(petName)) {
        button.classList.add("active");
    }

    button.addEventListener("click", function() {

        if (favorites.includes(petName)) {

            favorites = favorites.filter(function(pet) {
                return pet !== petName;
            });

            button.classList.remove("active");

        } else {

            favorites.push(petName);

            button.classList.add("active");

        }

        saveFavorites();

        if (document.querySelector("#favorites-container")) {
            showFavorites();
        }

    });

});



let adoptButtons = document.querySelectorAll(".adopt-btn");

adoptButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        let petCard = button.closest(".pet-card");

        let petName = petCard.querySelector("h3").textContent;

        alert("Thank you for choosing " + petName +
              "! We will contact you soon.");

    });

});


let searchInput = document.querySelector("#search");

if (searchInput) {

    searchInput.addEventListener("keyup", function() {

        let searchValue = searchInput.value.toLowerCase();

        let petCards = document.querySelectorAll(".pet-card");

        petCards.forEach(function(card) {

            let petName = card.querySelector("h3").textContent.toLowerCase();

            if (petName.includes(searchValue)) {

                card.style.display = "block";

            } else {

                card.style.display = "none";

            }

        });

    });

}



let categoryLinks = document.querySelectorAll(".pet-categories a");

categoryLinks.forEach(function(link) {

    link.addEventListener("click", function(event) {

        event.preventDefault();

        let category = link.textContent.trim().toLowerCase();

        let petCards = document.querySelectorAll("#pets .pet-card");

        petCards.forEach(function(card) {

            let petInfo = card.querySelector("p").textContent.toLowerCase();

            if (category === "all pets") {
                card.style.display = "block";
            }

            else if (category === "dogs" && (
                petInfo.includes("retriever") ||
                petInfo.includes("labrador") ||
                petInfo.includes("husky") ||
                petInfo.includes("dog")
            )) {
                card.style.display = "block";
            }

            else if (category === "cats" && (
                petInfo.includes("cat") ||
                petInfo.includes("shorthair") ||
                petInfo.includes("persian") ||
                petInfo.includes("ragdoll")
            )) {
                card.style.display = "block";
            }

            else if (category === "rabbits" && petInfo.includes("rabbit")) {
                card.style.display = "block";
            }

            else if (category === "others" && (
                petInfo.includes("cockatiel") ||
                petInfo.includes("lovebird")
            )) {
                card.style.display = "block";
            }

            else {
                card.style.display = "none";
            }

        });

    });

});


const pets = [

    {
        name: "Max",
        description: "Golden Retriever - 2 years",
        image: "images/dog2.png"
    },

    {
        name: "Oreo",
        description: "Dutch Rabbit - 8 months",
        image: "images/rabbit1.jpg"
    },

    {
        name: "Luna",
        description: "Persian Cat - 1 year",
        image: "images/persiancat1.jpg"
    },

    {
        name: "Kiwi",
        description: "Cockatiel - 1 year",
        image: "images/bird1.jpg"
    },

    {
        name: "Charlie",
        description: "Labrador - 3 years",
        image: "images/doglabrador.jpg"
    },

    {
        name: "Bella",
        description: "British Shorthair - 2 years",
        image: "images/shorthaircat.jpg"
    },

    {
        name: "Shadow",
        description: "Siberian Husky - 3 years",
        image: "images/dog3.jpg"
    },

    {
        name: "Coco",
        description: "Holland Lop - 1 year",
        image: "images/rabbit2.jpg"
    },

    {
        name: "Sunny",
        description: "Lovebird - 2 years",
        image: "images/bird2.jpg"
    },

    {
        name: "Milo",
        description: "Rex Rabbit - 1 year",
        image: "images/rabbit3.jpg"
    },

    {
        name: "Nala",
        description: "Ragdoll Cat - 2 years",
        image: "images/cat3.jpg"
    },

    {
        name: "Daisy",
        description: "Dog - 1 year",
        image: "images/dog4.jpg"
    }

];

function showFavorites() {

    let favoritesContainer = document.querySelector("#favorites-container");

    if (!favoritesContainer) {
        return;
    }

    favoritesContainer.innerHTML = "";

    let savedPets = pets.filter(function(pet) {
        return favorites.includes(pet.name);
    });

    if (savedPets.length === 0) {

        favoritesContainer.innerHTML =
            "<p class='empty-message'>You haven't added any favorite pets yet. ♡</p>";

    } else {

        savedPets.forEach(function(pet) {

            let card = document.createElement("div");

            card.className = "pet-card";

            card.innerHTML = `
                <img src="${pet.image}" alt="${pet.name}">
                <h3>${pet.name}</h3>
                <p>${pet.description}</p>
                <button class="remove-btn">Remove ♥</button>
            `;

            let removeButton = card.querySelector(".remove-btn");

            removeButton.addEventListener("click", function() {

                favorites = favorites.filter(function(name) {
                    return name !== pet.name;
                });

                saveFavorites();

                showFavorites();

            });

            favoritesContainer.appendChild(card);

        });

    }

}

showFavorites();


