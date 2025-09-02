document.addEventListener("DOMContentLoaded", function() {

  // Função para exibir os produtos do carrinho na tela
  function exibirProdutosDoCarrinho() {
    const produtos = JSON.parse(localStorage.getItem("carrinho")) || [];
    const container = document.getElementById("produtos-container");

    if (produtos.length === 0) {
      container.innerHTML = "<p>Nenhum produto selecionado.</p>";
    } else {
      let html = "<ul>";
      produtos.forEach((prod, index) => {
        html += `
          <li>
            ${prod.nome} - R$ ${prod.preco.toFixed(2)} - Quantidade: ${prod.quantidade}
            <button onclick="removerDoCarrinho(${index})">Remover</button>
          </li>
        `;
      });
      html += "</ul>";
      container.innerHTML = html;
    }
  }

  // Função para remover um produto do carrinho
  window.removerDoCarrinho = function(index) {
    let produtos = JSON.parse(localStorage.getItem("carrinho")) || [];
    
    // Remove o produto com base no índice
    produtos.splice(index, 1);
    
    // Salva a lista atualizada no localStorage
    localStorage.setItem("carrinho", JSON.stringify(produtos));
    
    // Recarrega a exibição dos produtos na página
    exibirProdutosDoCarrinho();
  };

  // Botão concluir compra
  const btn = document.getElementById("concluirCompra");
  btn.addEventListener("click", () => {
    const produtos = JSON.parse(localStorage.getItem("carrinho")) || [];
    if (produtos.length > 0) {
      gerarNotaFiscal(produtos);
      // Limpa o carrinho após a conclusão da compra
      localStorage.removeItem("carrinho");
      exibirProdutosDoCarrinho(); // Atualiza a tela para mostrar que o carrinho está vazio
    } else {
      alert("Nenhum produto no carrinho para concluir a compra.");
    }
  });

  function gerarNotaFiscal(produtos) {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();

    doc.setFontSize(16);
    doc.text("Nota Fiscal - Fictícia", 20, 20);
    doc.setFontSize(12);
    doc.text(`Data: ${new Date().toLocaleDateString()}`, 20, 30);

    let y = 40;
    produtos.forEach((p, i) => {
      doc.text(`${i+1}. ${p.nome} - R$ ${p.preco.toFixed(2)} x ${p.quantidade}`, 20, y);
      y += 10;
    });

    const total = produtos.reduce((sum, p) => sum + p.preco * p.quantidade, 0);
    doc.text(`Total: R$ ${total.toFixed(2)}`, 20, y + 10);

    const nfeFicticia = Math.floor(Math.random() * 90000000000000) + 10000000000000;
    doc.text(`NFe: ${nfeFicticia}`, 20, y + 20);

    doc.save(`nota_fiscal_${nfeFicticia}.pdf`);

    alert("Compra concluída e NFe gerada!");
  }

  // Carrega os produtos na tela quando a página é carregada
  exibirProdutosDoCarrinho();

});