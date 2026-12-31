
const tabela = document.getElementById("tabelaClientes");

// Dados iniciais da demonstração
let clientes = JSON.parse(localStorage.getItem("clientesDemo"));

if (!clientes) {
    clientes = [
        {
            id: 1,
            nome: "João",
            sobrenome: "Silva",
            email: "joao@email.com",
            celular: "41999999999"
        },
        {
            id: 2,
            nome: "Maria",
            sobrenome: "Santos",
            email: "maria@email.com",
            celular: "41988888888"
        }
    ];

    salvarClientes();
}

// Salvar no LocalStorage
function salvarClientes() {
    localStorage.setItem("clientesDemo", JSON.stringify(clientes));
}

// Exibir clientes na tabela
function listarClientes() {
    tabela.innerHTML = "";

    clientes.forEach(cliente => {
        tabela.innerHTML += `
            <tr>
                <th>${cliente.id}</th>
                <td>${cliente.nome}</td>
                <td>${cliente.sobrenome}</td>
                <td>${cliente.email}</td>
                <td>${cliente.celular}</td>

                <td class="d-flex gap-2">
                    <a href="cliente-edit.html?id=${cliente.id}"
                       class="btn btn-primary">
                        Editar
                    </a>

                    <button class="btn btn-danger"
                            onclick="deletarCliente(${cliente.id})">
                        Deletar
                    </button>
                </td>
            </tr>
        `;
    });
}

// Deletar cliente
function deletarCliente(id) {
    if (!confirm("Deseja realmente deletar este cliente?")) {
        return;
    }

    clientes = clientes.filter(cliente => cliente.id !== id);

    salvarClientes();
    listarClientes();
}

// Inicializar listagem
listarClientes();
