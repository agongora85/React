const characterNames = ['Goku', 'Vegeta', 'Trunks'];

const [ p1, p2, p3 ] = characterNames;
const [,,d3] = characterNames; 

console.log({p1, p2, p3});
console.log({d3});

// Se puede utilizar una función de tipo flecha y para iterar o llamar a cada uno de los valores se le puede agregar como parte del return el as const donde se indica que siempre se va a devolver los valores del tipo que se menciona
const returnsArrayFn = () => {
    return ['ABC', 123] as const;
};

const [letras, numeros] = returnsArrayFn();

console.log(numeros, letras);