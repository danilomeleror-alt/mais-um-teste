const readline = require('readline');   

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})

rl.question('Armazene um número nessa variável: ', (numero) =>{
    
    Number(numero);

    console.clear();
    if (NaN(numero)){
        console.log('O valor digitado não é um número válido.');
    } else {
        console.log(`O número armazenado é: ${numero}`);
    }

    rl.close();
})
