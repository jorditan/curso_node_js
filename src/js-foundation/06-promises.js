const {httpCplientPlugin} = require('../plugins')

const getPokemonById = async(id) => {
  const url = `https://pokeapi.co/api/v2/pokemon/${id}`;
  
  const pokemon = await httpCplientPlugin.get(url);
  

  return pokemon.name;
  // return fetch(url).then((response) => response.json())
  //   .then(() => {throw new Error ('El pokemon no existe')})
  //   .then((pokemon) => pokemon.name)
}

module.exports = {getPokemonById};