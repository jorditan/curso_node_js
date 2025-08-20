
// const {getUUID, getAge} = require('../plugins');

interface BuildMakePersonOptions {
  getUUID: () => string;
  getAge: (birthdate: string) => number;
}

interface PersonOptions {
  name: string;
  birthdate: string;
}

export const buildeMakePerson = ({getUUID, getAge}: BuildMakePersonOptions) => {
  return ({name, birthdate}: PersonOptions) => {
    return {
      id: getUUID(),
      name: name,
      birthdate: birthdate, 
      age: getAge(birthdate),
    }
  }
}

