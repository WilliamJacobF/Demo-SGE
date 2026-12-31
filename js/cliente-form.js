
const form = document.getElementById("formCliente");

if (!form) {
    console.error("Formulário não encontrado!");
} else {

    let clientes = JSON.parse(
        localStorage.getItem("clientesDemo") || "[]"
    );

    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get("id");

    // Se estiver editando, carrega os dados
    if (id !== null) {

        const cliente = clientes.find(
            c => c.id === Number(id)
        );

        if (!cliente) {
            alert("Cliente não encontrado!");
            window.location.href = "clientes.html";
        } else {
            document.getElementById("nome").value = cliente.nome;
            document.getElementById("sobrenome").value = cliente.sobrenome;
            document.getElementById("email").value = cliente.email;
            document.getElementById("celular").value = cliente.celular;
        }
    }

    // Cadastro ou edição
    form.addEventListener("submit", function(event) {

        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const sobrenome = document.getElementById("sobrenome").value.trim();
        const email = document.getElementById("email").value.trim();
        const celular = document.getElementById("celular").value.trim();

        if (!nome || !sobrenome || !email || !celular) {
            alert("Preencha todos os campos!");
            return;
        }

        if (id !== null) {

            const indice = clientes.findIndex(
                c => c.id === Number(id)
            );

            if (indice === -1) {
                alert("Cliente não encontrado!");
                return;
            }

            clientes[indice].nome = nome;
            clientes[indice].sobrenome = sobrenome;
            clientes[indice].email = email;
            clientes[indice].celular = celular;

            alert("Cliente atualizado!");

        } else {

            const novoId = clientes.length > 0
                ? Math.max(...clientes.map(c => Number(c.id))) + 1
                : 1;

            clientes.push({
                id: novoId,
                nome: nome,
                sobrenome: sobrenome,
                email: email,
                celular: celular
            });

            alert("Cliente cadastrado!");
        }

        localStorage.setItem(
            "clientesDemo",
            JSON.stringify(clientes)
        );

        window.location.href = "clientes.html";
    });
}
