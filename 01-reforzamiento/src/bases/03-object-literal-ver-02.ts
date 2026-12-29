interface Person {
    firstName: string;
    lastName: string;
    age: number;
    address?: Address;
    // Al incluir el caracter de ? hacemos que la propiedad sea opcional
    // Esta composición no se sugiere porque no permite el desarrollo escalable del proyecto
    /*
    address?: {
        postalCode : string;
        city: string;
    }*/
}

interface Address {
    postalCode : string;
    city: string;
}

const ironman: Person ={
    firstName: 'Tony',
    lastName: 'Stark',
    age: 45,
    address: {
        postalCode: 'ABC123',
        city: 'New York',
    },
};

// Agregando solamente const spiderman: Person = { }
// presionamos ctrl + . y nos deberá de aparecer la opción para agregar las demás propiedades que pertenecen a la misma interface de Person

/*const spiderman: Person = {
    firstName: "",
    lastName: "",
    age: 0
}*/

console.log(ironman);