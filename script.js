const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nome = document.getElementById("nome").value;
    const email = document.getElementById("email").value;

    const usuario = {
        nome: nome, 
        email: email,
        cep: document.getElementById("cep").value,
        logradouro: document.getElementById("logradouro").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value,
        numero: document.getElementById("numero").value
    }
        
    localStorage.setItem("usuario", JSON.stringify(usuario));

    mostrarDados();

    alert("Cadastro salvo com sucesso!");
})

function mostrarDados() {
    const dadosSalvos = JSON.parse(localStorage.getItem("usuario"));

    if(!dadosSalvos) return;

    document.getElementById("dadosSalvos").innerHTML = `
    <div class = "cardUsuario">
        <h3>Usuário Salvo</h3>
        <p><strong>Nome:</strong> ${dadosSalvos.nome}</p>
        <p><strong>Email:</strong> ${dadosSalvos.email}</p>
        <p><strong>CEP:</strong> ${dadosSalvos.cep}</p>
        <p><strong>Logradouro:</strong> ${dadosSalvos.logradouro}</p>
        <p><strong>Bairro:</strong> ${dadosSalvos.bairro}</p>
        <p><strong>Cidade:</strong> ${dadosSalvos.cidade}</p>
        <p><strong>Estado:</strong> ${dadosSalvos.estado}</p>
        <p><strong>Número:</strong> ${dadosSalvos.numero}</p>
    </div>`;

    document.getElementById("nome").value = dadosSalvos.nome;
    document.getElementById("email").value = dadosSalvos.email;
    document.getElementById("cep").value = dadosSalvos.cep;
    document.getElementById("logradouro").value = dadosSalvos.logradouro;
    document.getElementById("bairro").value = dadosSalvos.bairro;
    document.getElementById("cidade").value = dadosSalvos.cidade;
    document.getElementById("estado").value = dadosSalvos.estado;
    document.getElementById("numero").value = dadosSalvos.numero;
}

    document.getElementById("cep").addEventListener("blur", (evento) => {
        const cepInformado = evento.target.value;

        if (cepInformado.length !== 8) {
            alert("CEP inválido");
            return
        }

        fetch(`https://viacep.com.br/ws/${cepInformado}/json/`)
        .then(response => response.json())
        .then(data => {
            if (!data.erro) {
                document.getElementById("logradouro").value = data.logradouro;
                document.getElementById("bairro").value = data.bairro; 
                document.getElementById("cidade").value = data.localidade;
                document.getElementById("estado").value = data.uf;

                }else {
                    alert("CEP não encontrado.");
                }
            })

            .catch(error => {
                console.error("Erro ao buscar CEP:", error);
            });
   });

   mostrarDados();