
const form = document.getElementById("formProduto");

if (!form) {
    console.error("Formulário não encontrado!");
} else {

    let produtos = JSON.parse(
        localStorage.getItem("produtosDemo") || "[]"
    );

    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get("id");

    // Carregar dados para edição
    if (id !== null) {

        const produto = produtos.find(
            p => p.id === Number(id)
        );

        if (!produto) {
            alert("Produto não encontrado!");
            window.location.href = "produtos.html";
        } else {

            document.getElementById("produto").value = produto.produto;
            document.getElementById("codigo").value = produto.codigo;
            document.getElementById("data_de_recebimento").value = produto.data_de_recebimento;
            document.getElementById("preco_unitario").value = produto.preco_unitario;

        }
    }

    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("produto").value.trim();
        const codigo = document.getElementById("codigo").value.trim();
        const data = document.getElementById("data_de_recebimento").value;
        const preco = Number(document.getElementById("preco_unitario").value);

        if (!nome || !codigo || !data || !Number.isFinite(preco) || preco < 0) {
            alert("Preencha todos os campos corretamente!");
            return;
        }

        // EDITAR
        if (id !== null) {

            const indice = produtos.findIndex(
                p => p.id === Number(id)
            );

            if (indice === -1) {
                alert("Produto não encontrado!");
                return;
            }

            produtos[indice] = {
                ...produtos[indice],
                produto: nome,
                codigo: codigo,
                data_de_recebimento: data,
                preco_unitario: preco
            };

            alert("Produto atualizado com sucesso!");

        } 
        
        // CADASTRAR
        else {

            const novoId = produtos.length > 0
                ? Math.max(...produtos.map(p => Number(p.id))) + 1
                : 1;

            produtos.push({
                id: novoId,
                produto: nome,
                codigo: codigo,
                data_de_recebimento: data,
                preco_unitario: preco
            });

            alert("Produto cadastrado com sucesso!");
        }

        localStorage.setItem(
            "produtosDemo",
            JSON.stringify(produtos)
        );

        window.location.href = "produtos.html";

    });
}
