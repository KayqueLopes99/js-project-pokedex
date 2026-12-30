import { URL_POKEMON, listaPokemon, loadMoreButton, limit, offset, dialog, detalhes } from './poke-api.js';
import { Pokemon } from './pokemon-model.js';
import { tiposPokemon } from './pokemon-model.js';


// Criar os cards
function criarCardPokemon(pokemon) {

    const tipos = pokemon.types;
    const card = document.createElement("li");
    card.classList.add("pokemon-card");
    card.style.backgroundColor = tiposPokemon[tipos[0]]?.cor;

    card.innerHTML = `
    <div class="pokemon-info">
        <h2>${pokemon.name.charAt(0).toUpperCase() + pokemon.name.slice(1)}</h2>

        <div class="pokemon-types">
    ${tipos.map(tipo => `
        <span class="pokemon-type" style="background-color: ${tiposPokemon[tipo]?.cor}">
            ${tiposPokemon[tipo]?.nome || tipo}
        </span>
    `).join("")}
</div>
    </div>

    <div class="pokemon-image">
        <span class="pokemon-number">${pokemon.number}</span>

        <img
            src="${pokemon.photo}"
            alt="${pokemon.name}"
        >
    </div>
`;

    card.addEventListener("click", () => mostrarDetalhes(pokemon));
    listaPokemon.appendChild(card);
}

function mostrarDetalhes(pokemon) {
    dialog.style.backgroundColor = tiposPokemon[pokemon.types[0]]?.cor;

    detalhes.innerHTML = `
        <h2>${pokemon.name.toUpperCase()}</h2>
        <img src="${pokemon.photo}" alt="${pokemon.name}">
        <p>Altura: ${pokemon.height} m</p>
        <p>Peso: ${pokemon.weight} kg</p>
        <p>Habilidades: ${pokemon.abilities.join(", ")}</p>
        <ul>
            ${pokemon.stats.map(s => `<li>${s.nome}: ${s.valor}</li>`).join("")}
        </ul>
    `;

    dialog.showModal();
}

// Buscar Pokémon na API
let proximoOffset = offset;
let carregandoPokemons = false;

async function buscarPokemons() {
    if (carregandoPokemons) return;

    carregandoPokemons = true;
    if (loadMoreButton) loadMoreButton.disabled = true;

    try {
        const url = new URL(URL_POKEMON);
        url.searchParams.set("limit", limit);
        url.searchParams.set("offset", proximoOffset);

        const resposta = await fetch(url);
        const dados = await resposta.json();

        for (const pokemon of dados.results) {
            const respostaPokemon = await fetch(pokemon.url);
            const dadosPokemon = await respostaPokemon.json();

            const pokemonModel = new Pokemon();
            pokemonModel.number = dadosPokemon.id;
            pokemonModel.name = dadosPokemon.name;
            pokemonModel.types = dadosPokemon.types.map(tipo => tipo.type.name);
            pokemonModel.photo = dadosPokemon.sprites.other.dream_world.front_default;

            pokemonModel.height = dadosPokemon.height / 10;
            pokemonModel.weight = dadosPokemon.weight / 10; 
            pokemonModel.abilities = dadosPokemon.abilities.map(a => a.ability.name);
            pokemonModel.stats = dadosPokemon.stats.map(s => ({
                nome: s.stat.name,
                valor: s.base_stat
            }));

            criarCardPokemon(pokemonModel);
        }

        proximoOffset += dados.results.length;
        if (loadMoreButton) loadMoreButton.hidden = !dados.next;
    } finally {
        carregandoPokemons = false;
        if (loadMoreButton) loadMoreButton.disabled = false;
    }
}

loadMoreButton?.addEventListener("click", buscarPokemons);
buscarPokemons();