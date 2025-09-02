document.addEventListener("DOMContentLoaded", function() {

  const form = document.querySelector("form");
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const fornecedor = {
      nome: document.getElementById("nomeFornecedor").value,
      telefone: document.getElementById("telefone").value,
      email: document.getElementById("emailFornecedor").value,
      cnpj: document.getElementById("cnpj").value,
      endereco: document.getElementById("enderecoFornecedor").value,
    };

    let fornecedores = JSON.parse(localStorage.getItem("fornecedores")) || [];
    
    fornecedores.push(fornecedor);
    
    localStorage.setItem("fornecedores", JSON.stringify(fornecedores));

    form.reset();

    alert("Fornecedor cadastrado com sucesso!");
  });
});