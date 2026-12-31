
const tabela = document.getElementById("tabelaProdutos");

if (!tabela) {
    console.error("Tabela de produtos não encontrada!");
} else {

    let produtos = JSON.parse(
        localStorage.getItem("produtosDemo") || "[]"
    );

    // Dados iniciais
    if (produtos.length === 0) {

        produtos = [
            {
                id: 1,
                produto: "Teclado",
                codigo: "PROD001",
                data_de_recebimento: "2026-12-10",
                preco_unitario: 120.00
            },
            {
                id: 2,
                produto: "Mouse",
                codigo: "PROD002",
                data_de_recebimento: "2026-12-15",
                preco_unitario: 65.00
            }
        ];

        salvarProdutos();
    }

    // Salvar no LocalStorage
    function salvarProdutos() {
        localStorage.setItem(
            "produtosDemo",
            JSON.stringify(produtos)
        );
    }

    // Listar produtos
    function listarProdutos() {

        tabela.innerHTML = "";

        produtos.forEach(produto => {

            tabela.innerHTML += `
                <tr>
                    <th>${produto.id}</th>
                    <td>${produto.produto}</td>
                    <td>${produto.codigo}</td>
                    <td>${produto.data_de_recebimento}</td>
                    <td>R$ ${Number(produto.preco_unitario).toFixed(2)}</td>

                    <td class="d-flex gap-2">
                        <a href="produto-edit.html?id=${produto.id}"
                           class="btn btn-primary">
                            Editar
                        </a>

                        <button class="btn btn-danger"
                            onclick="deletarProduto(${produto.id})">
                            Deletar
                        </button>
                    </td>
                </tr>
            `;

        });
    }

    // Deletar produto
    function deletarProduto(id) {

        if (!confirm("Deseja realmente deletar este produto?")) {
            return;
        }

        produtos = produtos.filter(
            produto => produto.id !== id
        );

        salvarProdutos();
        listarProdutos();
    }

    window.deletarProduto = deletarProduto;

    listarProdutos();
}
