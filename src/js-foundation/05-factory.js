
// const {getUUID, getAge} = require('../plugins');

const buildeMakePerson = ({getUUID, getAge}) => {
  return ({name, birthdate}) => {
    return {
      id: getUUID(),
      name: name,
      birthdate: birthdate, 
      age: getAge(birthdate),
    }
  }
}


// const obj = {
//   name: 'John Doe',
//   birthdate: '2005-05-06'
// }

// const john = buildPerson(obj)

// console.log(john)

module.exports = {
  buildeMakePerson, 
}