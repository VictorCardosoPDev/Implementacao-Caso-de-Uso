document.addEventListener("DOMContentLoaded", function() {
  
  function carregarFornecedores() {
    const fornecedores = JSON.parse(localStorage.getItem("fornecedores")) || [];
    const tabelaBody = document.getElementById("listaFornecedores");
    
    tabelaBody.innerHTML = '';
    
    if (fornecedores.length === 0) {
      tabelaBody.innerHTML = '<tr><td colspan="5">Nenhum fornecedor cadastrado.</td></tr>';
    } else {
      fornecedores.forEach(fornecedor => {
        const row = document.createElement("tr");
        row.innerHTML = `
          <td>${fornecedor.nome}</td>
          <td>${fornecedor.telefone}</td>
          <td>${fornecedor.email}</td>
          <td>${fornecedor.cnpj}</td>
          <td>${fornecedor.endereco}</td>
        `;
        tabelaBody.appendChild(row);
      });
    }
  }

  carregarFornecedores();
});