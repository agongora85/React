const myArray: number[] = [1,2,3,4,5,6]

myArray.push(10)
myArray.push(11);

console.log(myArray)

for (const myNumber of myArray) {
    console.log(myNumber + 10)
}

// Si manejo la siguiente línea todo lo que haga con myArray2 va a afectar al myArray
// const myArray2 = myArray;

// Para evitar lo anterior puedo hacer uso del spred
// de esa forma la afectación o modificación que tenga con myArray2 no afectará al myArray
// const myArray2 = [...myArray];

/* Sin embargo, cuando se llega a tener un arreglo de objetos, recordemos que spred solamente aplica al primer nivel, por lo tanto, lo conveniente es llevar a cabo un structuredClone de la siguiente manera*/

const myArray2 = structuredClone(myArray);

myArray2.push(7);

console.log({myArray, myArray2});