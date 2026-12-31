
const tabela = document.getElementById("tabelaFinancias");

if (!tabela) {
    console.error("Tabela de finanças não encontrada!");
} else {

    let financias = JSON.parse(
        localStorage.getItem("financiasDemo") || "[]"
    );

    // Dados iniciais
    if (financias.length === 0) {

        financias = [
            {
                id: 1,
                descricao: "Venda de produtos",
                tipo: "Entrada",
                valor: 500.00,
                data_de_pagamento: "2026-12-10"
            },
            {
                id: 2,
                descricao: "Pagamento de fornecedor",
                tipo: "Saída",
                valor: 150.00,
                data_de_pagamento: "2026-12-15"
            }
        ];

        salvarFinancias();
    }

    // Salvar no LocalStorage
    function salvarFinancias() {
        localStorage.setItem(
            "financiasDemo",
            JSON.stringify(financias)
        );
    }

    // Listar finanças
    function listarFinancias() {

        tabela.innerHTML = "";

        financias.forEach(financia => {

            tabela.innerHTML += `
                <tr>
                    <th>${financia.id}</th>
                    <td>${financia.descricao}</td>
                    <td>${financia.tipo}</td>
                    <td>R$ ${Number(financia.valor).toFixed(2)}</td>
                    <td>${financia.data_de_pagamento}</td>

                    <td class="d-flex gap-2">
                        <a href="financia-edit.html?id=${financia.id}"
                           class="btn btn-primary">
                            Editar
                        </a>

                        <button class="btn btn-danger"
                            onclick="deletarFinancia(${financia.id})">
                            Deletar
                        </button>
                    </td>
                </tr>
            `;

        });
    }

    // Deletar finança
    function deletarFinancia(id) {

        if (!confirm("Deseja realmente deletar este registro?")) {
            return;
        }

        financias = financias.filter(
            financia => financia.id !== id
        );

        salvarFinancias();
        listarFinancias();
    }

    window.deletarFinanca = deletarFinancia;

    listarFinancias();
}
