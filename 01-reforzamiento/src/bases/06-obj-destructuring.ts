const person = {
    name: 'Tony',
    age: 45,
    key: 'Ironman',
};
// La siguiente es una forma tradicional o simple
/*const name = person.name;
const age = person.age;
const key = person.key;

console.log(name, age, key);*/
// Otra manera más optima de desestructurar el objeto consiste de la siguiente manera
// con el simple hecho de incluir las llaves {} nos debe de aparecer como sugerencia todas y cada una de las propiedades a la cuales podemos llamar
// no importa el orden en el cual se llamen
const {name: ironmanName, age: ageIronmanAge, key} = person;

console.log({ ironmanName, ageIronmanAge, key }); 

interface Hero {
    name: string; 
    age: number;
    key: string;
    rank?: string    
}

const useContext = ( { key, name, age, rank = 'sin rango' } : Hero) => {
    return {
        keyName: key,
        user: {
            name,
            age,
        },
        rank: rank
    };
};

person.age = 40;

const { 
    rank, 
    keyName, 
    user,
    // user: { name, age } 
} = useContext(person);

const { name, age } = user;

console.log({ rank, keyName, name, age });
