const ironman={
    firstName: 'Tony',
    lastName: 'Stark',
    age: 41,
    address: {
        postalCode: 'ABC123',
        city: 'New York',
    },
};

// Si realizamos la siguiente modificación, ambos datos apuntan al mismo espacio en memoria, lo que quiere decir que al momento de modificar un atributo, este se va a ver reflejado tanto en ironman como spiderman
//const spiderman =ironman;

// para poder modificar los datos de manera independiente, manteniendo un clon y manipulación de datos sin afectar a ironman se puede llevar a cabo la siguiente modificación mediante el operador spread ...
// const spiderman={...ironman};
const spiderman = structuredClone(ironman);

// En las siguientes lineas hacemos la modificación a los datos que se encuentran dentro del primer nivel
spiderman.firstName = 'Peter';
spiderman.lastName = 'Parker';
spiderman.age = 22;
// Al hacer la siguiente modificación con el spread se modificaría ambos personaje tanto ironman como spiderman
spiderman.address.city = 'San José';

// Para evitar que al modificar una propiedad afecte a la otra, se pude hacer uso de structuredClone

ironman.firstName = 'Alejandro';
ironman.lastName = 'Góngora';

console.log(ironman, spiderman)