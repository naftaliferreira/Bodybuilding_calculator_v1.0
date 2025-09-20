/*
Fórmula: IMC = Peso (kg) / [Altura (m)]²

*/



function calculoIMC(p, a, g, i){

    let peso = prompt('Digite o seu peso em kg: ');
    let altura = prompt('Digite a sua altura em M');
    let genero = prompt('Digite o seu gênero M/F: ');
    let idade = prompt('Digite a sua idade: ');

    let AlturaQuadrado = (altura * altura);

    imc = (peso / AlturaQuadrado);

    console.log('imc');
}

calculoIMC();