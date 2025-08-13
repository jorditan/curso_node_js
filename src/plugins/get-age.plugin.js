const getAgePlugin = require('get-age');

const getAge = (birhdate) => {
  if (!birhdate) return new Error('Birthdate is required');

  return getAgePlugin(birhdate)
}

module.exports = {
  getAge,
}