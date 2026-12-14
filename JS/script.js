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

let adoptionPage = document.querySelector("#adoption-page");

if (adoptionPage) {

    let successPage = document.querySelector("#success-page");
    let homeSections = document.querySelectorAll(".hero, .pets-section, .about");
    let selectedPet = "";

    function showView(view) {
        homeSections.forEach(function(section) {
            section.style.display = view === "home" ? "" : "none";
        });
        adoptionPage.style.display = view === "adoption" ? "block" : "none";
        successPage.style.display = view === "success" ? "block" : "none";
    }

    document.querySelectorAll(".adopt-btn").forEach(function(button) {
        button.addEventListener("click", function() {
            let card = button.closest(".pet-card");
            let image = card.querySelector("img");
            selectedPet = card.querySelector("h3").textContent;

            document.querySelector("#adoption-image").src = image.src;
            document.querySelector("#adoption-name").textContent = selectedPet;
            document.querySelector("#adoption-info").innerHTML =
                "<p>" + card.querySelector("p").textContent + "</p>";

            showView("adoption");
            window.scrollTo(0, 0);
        });
    });

    document.querySelector("#back-btn").addEventListener("click", function() {
        showView("home");
        document.querySelector("#pets").scrollIntoView();
    });

    document.querySelector("#confirm-adoption").addEventListener("click", function() {
        document.querySelector("#success-message").textContent =
            "Thank you for adopting " + selectedPet + "! We will contact you soon.";
        showView("success");
        window.scrollTo(0, 0);
    });

    document.querySelector("#success-page .btn").addEventListener("click", function(event) {
        event.preventDefault();
        showView("home");
        document.querySelector("#pets").scrollIntoView();
    });
}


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

//messages

let messageInput = document.getElementById("messageInput");
let chatMessages = document.getElementById("chatMessages");

function sendMessage() {
    let message = messageInput.value.trim();
    if (message === "") {
        alert("Please write a message!");
    } else {
        let newMessage = document.createElement("div");
        newMessage.className = "message sent";
        newMessage.textContent = message;
        chatMessages.appendChild(newMessage);
        messageInput.value = "";
    }
}

if (messageInput) {
    messageInput.addEventListener("keyup", function(event) {
        if (event.key === "Enter") {
            sendMessage();
        }
    });
}


//Login

function togglePassword() {
    let passwordInput = document.getElementById("loginPassword");

    if (passwordInput.type === "password") {
        passwordInput.type = "text";
    } else {
        passwordInput.type = "password";
    }
}


let rememberMe = document.getElementById("rememberMe");
let emailInput = document.getElementById("loginEmail");

if (emailInput && rememberMe && localStorage.getItem("savedEmail")) {
    emailInput.value = localStorage.getItem("savedEmail");
    rememberMe.checked = true;
}

let loginForm = emailInput ? emailInput.closest("form") : null;

if (loginForm && rememberMe) {
    loginForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let email = emailInput.value;
        let password = document.getElementById("loginPassword").value;

        if (email === "" || password === "") {
            alert("Please fill in all fields!");
        } else {
            if (rememberMe.checked) {
                localStorage.setItem("savedEmail", email);
            } else {
                localStorage.removeItem("savedEmail");
            }

            alert("Login successful! Welcome to Pet Adopt.");
        }
    });
}


if (document.getElementById("fullName")) {

    let registerForm = document.querySelector("form");

    registerForm.addEventListener("submit", function(event) {
        event.preventDefault();

        let fullName = document.getElementById("fullName").value;
        let email = document.getElementById("registerEmail").value;
        let password = document.getElementById("registerPassword").value;
        let confirmPassword = document.getElementById("confirmPassword").value;
        let phone = document.getElementById("phone").value;
        let city = document.getElementById("city").value;
        let terms = document.getElementById("terms").checked;

        let gender = document.querySelector('input[name="gender"]:checked');

        if (password !== confirmPassword) {
            alert("Passwords do not match!");
            return;
        }

        if (gender === null) {
            alert("Please select your gender!");
            return;
        }

        if (terms === false) {
            alert("Please accept Terms and Conditions!");
            return;
        }

        let user = {
            fullName: fullName,
            email: email,
            phone: phone,
            city: city,
            gender: gender.value
        };

        localStorage.setItem("user", JSON.stringify(user));

        alert("Your account has been created successfully!");

        registerForm.reset();
    });
}
