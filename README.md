# Pokédex
 
Pokédex web feita com HTML, CSS e JavaScript, como desafio de projeto da [DIO](https://www.dio.me/). Os dados dos Pokémon vêm da [PokéAPI](https://pokeapi.co/).
 
## Funcionalidades
 
- Listagem de Pokémon com número, nome, imagem e tipos.
- Cor de cada card de acordo com o tipo do Pokémon (ex.: verde para planta, laranja para fogo, azul para água).
- Botão **Load More** para carregar mais Pokémon.
- **Detalhes do Pokémon** (expansão do desafio): ao clicar em um card, abre uma janela com:
  - altura e peso;
  - habilidades;
  - atributos (HP, ataque, defesa, ataque especial, defesa especial e velocidade).
 
## Telas
 
### Listagem
 
![Listagem de Pokémon](screenshots/lista.png)
 
### Detalhes
 
![Detalhes do Bulbasaur](screenshots/detalhes.png)
 
## Tecnologias
 
- HTML5
- CSS3
- JavaScript
- PokéAPI
 
## Como executar
 
É necessário ter o [Git](https://git-scm.com/) e o [Node.js](https://nodejs.org/) instalados, além de conexão com a internet.
 
```bash
git clone https://github.com/KayqueLopes99/js-project-pokedex.git
cd js-project-pokedex
npx http-server . -p 8080
```
 
Depois, acesse `http://localhost:8080` no navegador.
 
## Aprendizados
 
- Consumo de uma API REST com JavaScript.
- Criação de elementos da página a partir dos dados recebidos.
- Tratamento de eventos de clique para carregar mais itens e exibir detalhes.
- Estilização dinâmica de acordo com o tipo do Pokémon.
 
## Autor
 
Desenvolvido por [Kayque Lopes](https://github.com/KayqueLopes99).
 