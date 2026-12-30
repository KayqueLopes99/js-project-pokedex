export const tiposPokemon = {
    fire: { cor: "#F08030", nome: "fogo" },
    water: { cor: "#6890F0", nome: "água" },
    grass: { cor: "#78C850", nome: "planta" },
    electric: { cor: "#F8D030", nome: "elétrico" },
    poison: { cor: "#A040A0", nome: "veneno" },
    bug: { cor: "#A8B820", nome: "inseto" },
    normal: { cor: "#A8A878", nome: "normal" },
    flying: { cor: "#A890F0", nome: "voador" },
    ground: { cor: "#E0C068", nome: "terrestre" },
    fairy: { cor: "#EE99AC", nome: "fada" },
    fighting: { cor: "#C03028", nome: "lutador" },
    psychic: { cor: "#F85888", nome: "psíquico" },
    rock: { cor: "#B8A038", nome: "pedra" },
    ghost: { cor: "#705898", nome: "fantasma" },
    ice: { cor: "#98D8D8", nome: "gelo" },
    dragon: { cor: "#7038F8", nome: "dragão" },
    dark: { cor: "#705848", nome: "sombrio" },
    steel: { cor: "#B8B8D0", nome: "aço" }
};


export class Pokemon {
    number;
    name;
    types = [];
    photo;
    height;
    weight;
    abilities = [];
    stats = [];
}