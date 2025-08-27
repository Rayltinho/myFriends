// Array para armazenar os amigos
let amigos = [];

//adicionar amigo 
function adicionarAmigo() {
    const input = document.getElementById("amigo");
    const nome = input.value.trim();

    if (nome !== "") {
        amigos.push(nome);
        atualizarLista();
        input.value = "";
    } else {
        alert("Digite um nome para registro!");
    }
}

// Atualiz
function atualizarLista() {
    const lista = document.getElementById("listaAmigos");
    lista.innerHTML = ""; 

    amigos.forEach((nome) => {
        const item = document.createElement("li");
        item.textContent = nome;
        lista.appendChild(item);
    });
}

// Sorteia amigo 
function sortearAmigo() {
    if (amigos.length === 0) {
        alert("Adicione pelo menos um amigo para sortear!");
        return;
    }

    const resultado = document.getElementById("resultado");
    resultado.innerHTML = ""; 

    const sorteado = amigos[Math.floor(Math.random() * amigos.length)];

    const item = document.createElement("li");
    item.textContent = `🎁 Seu amigo secreto é: ${sorteado}`;
    resultado.appendChild(item);
}
