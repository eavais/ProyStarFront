const characterListDiv = document.getElementById('character-list');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

let characters = [];
let currentPage = 1;
const charactersPerPage = 8;

const cargarCharacters = async (url) => {
    const characterResponse = await fetch(url);
    const characterData = await characterResponse.json();

    console.log('characterData', characterData);

    characters = characterData;
    currentPage = 1;

    mostrarCharacters();
}

const mostrarCharacters = () => {
    characterListDiv.innerHTML = '';

    const start = (currentPage - 1) * charactersPerPage;
    const end = start + charactersPerPage;

    const charactersToShow = characters.slice(start, end);

    charactersToShow.forEach((character) => {
        characterListDiv.innerHTML +=
            `<div class="bg-white rounded-2xl shadow-md p-4 hover:scale-105 hover:shadow-xl transition duration-300 cursor-pointer">
                <h2 class="mt-3 text-lg font-bold text-center">${character.name}</h2>
                <p class="text-center text-sm text-gray-600">Altura: ${character.height} cm</p>
                <p class="text-center text-sm text-gray-600">Peso: ${character.mass} kg</p>
                <p class="text-center text-sm text-gray-600">Género: ${character.gender}</p>
                <p class="text-center text-sm text-gray-600">Nacimiento: ${character.birth_year}</p>
            </div>`;
    });

    prevBtn.disabled = currentPage === 1;
    nextBtn.disabled = end >= characters.length;
}

prevBtn.addEventListener('click', () => {
    if (currentPage > 1) {
        currentPage--;
        mostrarCharacters();
    }
});

nextBtn.addEventListener('click', () => {
    if (currentPage * charactersPerPage < characters.length) {
        currentPage++;
        mostrarCharacters();
    }
});

cargarCharacters('https://swapi.info/api/people');