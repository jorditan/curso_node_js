// const {getUUID, getAge} = require('./plugins');
// const {getPokemonById} = require('./js-foundation/06-promises');
// const { buildLogger } = require('./plugins');

// LOGGER -- MIGRADO A TYPESCRIPT

import { buildLogger } from "./plugins/logger.plugin";

const logger = buildLogger('app.js');

logger.log('Hola mundo');
logger.error('Error de prueba');


// GET POKEMON BY ID -- MIGRADO A TYPESCRIPT
// // getPokemonById(4).then(name => console.log(name)).catch((error) =>console.error(error)).finally(() => console.log('Finalizado'));


// // const {buildeMakePerson} = require('./js-foundation/05-factory')

// // const obj = {
// //   name: 'John Doe',
// //   birthdate: '2005-05-06'
// // }

// // const makePerson = buildeMakePerson({getUUID, getAge})

// // const john = makePerson(obj);

// // console.log(john)
