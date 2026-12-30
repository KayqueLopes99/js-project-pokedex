export const listaPokemon = document.getElementById("pokemonList");
export const loadMoreButton = document.getElementById("loadMoreButton");
export const dialog = document.getElementById("pokemonDialog");
export const detalhes = document.getElementById("pokemonDetails");

export const offset = 0;

export const limit = 10;

export const URL_POKEMON = `https://pokeapi.co/api/v2/pokemon?offset=${offset}&limit=${limit}`;