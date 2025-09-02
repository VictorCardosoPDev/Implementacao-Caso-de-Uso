document.addEventListener("DOMContentLoaded", function() {
  
  function carregarClientes() {
    const clientes = JSON.parse(localStorage.getItem("clientes")) || [];
    const tabelaBody = document.getElementById("listaClientes");
    
    tabelaBody.innerHTML = '';
    
    if (clientes.length === 0) {
      tabelaBody.innerHTML = '<tr><td colspan="5">Nenhum cliente cadastrado.</td></tr>';
    } else {
      clientes.forEach(cliente => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${cliente.nome}</td>
          <td>${cliente.email}</td>
          <td>${cliente.cpf}</td>
          <td>${cliente.rg}</td>
          <td>${cliente.endereco}</td>
        `;
        tabelaBody.appendChild(row);
      });
    }
  }

  carregarClientes();
});