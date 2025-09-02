document.addEventListener("DOMContentLoaded", function() {

  const form = document.querySelector("form");
  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const cliente = {
      nome: document.getElementById("nome").value,
      email: document.getElementById("email").value,
      cpf: document.getElementById("cpf").value,
      rg: document.getElementById("rg").value,
      endereco: document.getElementById("endereco").value,
    };

    let clientes = JSON.parse(localStorage.getItem("clientes")) || [];
    
    clientes.push(cliente);
    
    localStorage.setItem("clientes", JSON.stringify(clientes));

    form.reset();

    alert("Cliente cadastrado com sucesso!");
  });
});