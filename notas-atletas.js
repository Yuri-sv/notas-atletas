let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];

// ordena as notas dos atletas de maior para menor 

function ordenaNotas(notas){

   return notas.sort((a, b) => a - b );

}

// filtra as notas desconsiderando a maior e menor 

function filtraNotas(notas){
  return notas.slice(1, 4);
}

// Calcula a média dos valores das notas

function calcularMedia(notas){

  let soma = notas.reduce((total, atual ) => total += atual );
  return soma/ notas.length; 

}

// realiza as operações necessárias para retornar os valores para o usuário 

function retorno(atletas){

  for(let i = 0; i < atletas.length; i++){

    let notasOrdenadas = ordenaNotas(atletas[i].notas);
    let notasFiltradas = filtraNotas(notasOrdenadas);
    let media = calcularMedia(notasFiltradas)

    atletas[i].media = media;

    console.log(`Atleta: ${atletas[i].nome}\nNotas Obtidas: ${atletas[i].notas}\nMédia Valida: ${atletas[i].media}\n`);
  }

  
}

retorno(atletas);