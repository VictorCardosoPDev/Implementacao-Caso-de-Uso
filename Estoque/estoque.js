document.addEventListener("DOMContentLoaded", function() {

  function carregarEstoque() {
    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
    let tabela = document.getElementById("tabelaEstoque");
    tabela.innerHTML = "";

    produtos.forEach((produto, index) => {
      if (produto.quantidade === undefined) produto.quantidade = 0;

      let row = `
        <tr>
          <td>${produto.codigo}</td>
          <td>${produto.nome}</td>
          <td>${produto.fornecedor}</td>
          <td>R$ ${produto.preco.toFixed(2)}</td>
          <td id="qtd-${index}">${produto.quantidade}</td>
          <td>
            <input type="number" id="qtdDesejada-${index}" min="1" max="${produto.quantidade}" value="1" style="width:50px;">
            <button onclick="adicionarCarrinho(${index})">Adicionar ao Carrinho</button>
            <button onclick="alterarQuantidade(${index}, 1)">+</button>
            <button onclick="alterarQuantidade(${index}, -1)">-</button>
            <button onclick="removerProduto(${index})">Remover</button>
          </td>
        </tr>
      `;
      tabela.innerHTML += row;
    });

    localStorage.setItem("produtos", JSON.stringify(produtos));
  }

  window.alterarQuantidade = function(index, valor) {
    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
    
    // Converte a quantidade para um número antes de somar ou subtrair
    let quantidadeAtual = parseInt(produtos[index].quantidade);
    
    produtos[index].quantidade = quantidadeAtual + valor;
    
    if (produtos[index].quantidade < 0) produtos[index].quantidade = 0;
    
    localStorage.setItem("produtos", JSON.stringify(produtos));
    carregarEstoque();
  }

  window.removerProduto = function(index) {
    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
    produtos.splice(index, 1);
    localStorage.setItem("produtos", JSON.stringify(produtos));
    carregarEstoque();
  }

  window.adicionarCarrinho = function(index) {
    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];

    // Pega a quantidade desejada informada pelo usuário
    const qtdDesejada = parseInt(document.getElementById(`qtdDesejada-${index}`).value);

    if (qtdDesejada > produtos[index].quantidade) {
      alert("Quantidade maior que o estoque disponível!");
      return;
    }

    // Adiciona o produto ao carrinho com a quantidade desejada
    carrinho.push({
      ...produtos[index],
      quantidade: qtdDesejada
    });

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert(`${produtos[index].nome} (x${qtdDesejada}) adicionado ao carrinho!`);
  }

  carregarEstoque();
});