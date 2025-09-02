document.addEventListener("DOMContentLoaded", function() {
  const form = document.getElementById("formProduto");

  form.addEventListener("submit", function(e) {
    e.preventDefault();

    const codigo = document.getElementById("codigo").value;
    const nome = document.getElementById("nomeProduto").value;
    const preco = parseFloat(document.getElementById("preco").value);
    const fornecedor = document.getElementById("fornecedor").value;
    const quantidade = document.getElementById("qtn").value;

    const produto = {
      codigo,
      nome,
      preco,
      fornecedor,
      quantidade
    };

    let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
    produtos.push(produto);
    localStorage.setItem("produtos", JSON.stringify(produtos));

    alert("Produto salvo com sucesso!");
    form.reset();
  });
});
