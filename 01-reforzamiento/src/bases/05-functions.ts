function greet(name: string){
    return `Hola ${ name }`
}

const greet2 = (name: string) => {
    return `Hola ${ name }`
}

function getUser(){
    return {
        uid: 'ABC-123',
        username: 'El_Papi123',
    };
}

const getUser2 = () => {
    return {
        uid: 'ABC-123',
        username: 'El_Papi123',
    };
}

interface User {
    uid: string;
    username: string;
}

// En el siguiente bloque de código quiere decir que se tiene una función que devuelve un tipo User que corresponde a una interfaz
function getUser4():User {
    return {
        uid: 'ABC-123',
        username: 'El_Papi23',
    }
}


// El siguiente bloque de código hacer referencia a un retorno implicito
const getUser3 = () => ({
    uid: 'ABC-123',
    username: 'El_Papi23',
});

const message = greet('Goku');
const message2 = greet2('Vegeta');
console.log(message, message2);

const user = getUser();
const user2 = getUser2();
const user3 = getUser3();
const user4 = getUser4();
console.log(user, user2, user3, user4);

const myNumbers: number[] = [1,2,3,4,5,6];

myNumbers.forEach((value) => {
    console.log({value})
});

myNumbers.forEach((value, index, arr) => {
    console.log(value, index, arr)
});


