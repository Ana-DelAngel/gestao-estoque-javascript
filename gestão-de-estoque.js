//Sistema de gestão de estoque - Produtos de Informática
let prompt = require("prompt-sync")();

//funções
function exibirEstoque(listaProdutos){
  
}

const listaProdutos = [];

//Loops permitirão que o usuário utilize o sistema e opte por sair
while (true) {
  //exibi informações sobre o sistema:
  console.log(
    "Escolha uma opção: \n1.Acrescentar produto \n2.Exluir item \n3.Atualizar item \n4.Listar Produtos \n5.Sair",
  );

  //Coletar escolha do usário
  let escolhaUsuario = Number(prompt("Digite sua escolha: "));
  let produto;
  let produtoEncontrado = false;

  //Permite que o usuario escolha diferentes partes do sistema. Controle de fluxo
  //Acrescentar item
  if (escolhaUsuario == 1) {
    let quantidadeItens = Number(
      prompt("Quantos itens você quer acrescentar? "),
    );
    //Repetir até o usuario acrescentar todos os produtos
    for (let i = 0; i < quantidadeItens; i++) {
      produto = prompt(
        "Digite o nome do produto que você deseja acrescentar: ",
      );
      listaProdutos.push(produto);
    }//fim for
    console.log("Itens acrescentados com sucesso!");
    prompt("");
    console.clear();

    //Excluir item
  } else if (escolhaUsuario == 2) {
    produto = prompt("Digite o nome do produto que você deseja excluir: ");
    //inicio do loop para achar o produto na lista
    for (let i = 0; i < listaProdutos.length; i++) {
      if (produto == listaProdutos[i]) {
        listaProdutos.splice(i, 1);//Exclui item da lista
        produtoEncontrado = true;
      }
    } //fim for
    if(produtoEncontrado == false){
        console.log("Produto não Encontrado");
    }else{
      console.log("Item excluídos com sucesso!");
    }
    prompt("");
    console.clear();

    //Substituir item
  } else if (escolhaUsuario == 3) {
    console.log(listaProdutos);
    produto = prompt("Digite o nome do produto que você quer substuir: ");
    let substuir = prompt("Agora digite o nome do novo item: ");
    //inicio do loop para achar o produto na lista
    for (let i = 0; i < listaProdutos.length; i++) {
      if (produto == listaProdutos[i]) {
        //Substui o produto na lista
        listaProdutos.splice(i, 1, substuir);
        produtoEncontrado = true;
      }
    } //fim for
    if(produtoEncontrado == false){
        console.log("Produto não Encontrado");
    }else{
      console.log("Lista Atualizada!");
    }
    prompt("");
    console.clear();

    //Imprmir lista listada
  } else if (escolhaUsuario == 4) {
    for (let i = 0; i < listaProdutos.length; i++) {
      console.log(i + 1, "-", listaProdutos[i]);
    }
    prompt("");
    console.clear();

    //Sair do programa
  } else if (escolhaUsuario == 5) {
    console.log("\nObrigada por usar o nosso sistema!");
    break;
    
    //Opção inválida
  } else {
    console.log("Digite uma opção válida!");
    continue;
  }
}
