const pokeInput = document.getElementById("pokeInput");
const pokemonFinderForm = document.getElementById("pokemonFinderForm");
const pokeName = document.getElementById("pokeName");
const pokeImg = document.getElementById("pokeImg");
const errorDisplay = document.getElementById("errorDisplay");
let imgContainer = document.querySelector(".img-container");



pokemonFinderForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const pokemon = pokeInput.value;
    
    if (pokemon) {
        fetchPokemon(pokemon);
    } else {
        getError("Please Enter a Pokemon Name!")
    };
});


async function fetchPokemon(pokemon) {
    try {
        const url = `https://pokeapi.co/api/v2/pokemon/${pokemon}`
        const response = await fetch(url);
        
        if (!response.ok) {
            throw new Error("Could not find the Pokemon!");
        }
        

        const data = await response.json();
        console.log(data);
        
        getPokemonData(data);
    } catch (error) {
        getError("❌" + error.message);
    };
};

function getPokemonData(data) {
    const { name, sprites } = data;
    imgContainer.style.display = "block"
    pokeName.textContent = name;
    pokeImg.src = sprites.front_default;
    errorDisplay.textContent = "";
};









function getError(message) {
    errorDisplay.textContent = message;
};