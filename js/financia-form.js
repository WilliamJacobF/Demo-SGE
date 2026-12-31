
const form = document.getElementById("formFinancia");

if (!form) {
    console.error("Formulário não encontrado!");
} else {

    let financias = JSON.parse(
        localStorage.getItem("financiasDemo") || "[]"
    );

    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get("id");

    // Carregar dados para edição
    if (id !== null) {

        const financia = financias.find(
            f => f.id === Number(id)
        );

        if (!financia) {
            alert("Registro não encontrado!");
            window.location.href = "financias.html";
        } else {

            document.getElementById("descricao").value = financia.descricao;
            document.getElementById("tipo").value = financia.tipo;
            document.getElementById("valor").value = financia.valor;
            document.getElementById("data_de_pagamento").value = financia.data_de_pagamento;

        }
    }

    // Cadastro ou edição
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const descricao = document.getElementById("descricao").value.trim();
        const tipo = document.getElementById("tipo").value;
        const valor = Number(document.getElementById("valor").value);
        const data = document.getElementById("data_de_pagamento").value;

        if (
            !descricao ||
            !["Entrada", "Saída"].includes(tipo) ||
            !data ||
            !Number.isFinite(valor) ||
            valor <= 0
        ) {
            alert("Preencha todos os campos corretamente!");
            return;
        }

        // EDITAR
        if (id !== null) {

            const indice = financias.findIndex(
                f => f.id === Number(id)
            );

            if (indice === -1) {
                alert("Registro não encontrado!");
                return;
            }

            financias[indice] = {
                ...financias[indice],
                descricao: descricao,
                tipo: tipo,
                valor: valor,
                data_de_pagamento: data
            };

            alert("Registro atualizado com sucesso!");

        }

        // CADASTRAR
        else {

            const novoId = financias.length > 0
                ? Math.max(...financias.map(f => Number(f.id))) + 1
                : 1;

            financias.push({
                id: novoId,
                descricao: descricao,
                tipo: tipo,
                valor: valor,
                data_de_pagamento: data
            });

            alert("Registro cadastrado com sucesso!");
        }

        localStorage.setItem(
            "financiasDemo",
            JSON.stringify(financias)
        );

        window.location.href = "financias.html";

    });
}
