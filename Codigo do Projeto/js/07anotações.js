// ======================================
// ARRAY DAS NOTAS
// ======================================
let notas = [];



// ======================================
// CARREGAR NOTAS
// ======================================
function carregarNotas(){

    let notasSalvas =

        localStorage.getItem("notas");


    if(notasSalvas){

        notas = JSON.parse(notasSalvas);

    }


    mostrarNotas();

}



// ======================================
// SALVAR STORAGE
// ======================================
function salvarStorage(){

    localStorage.setItem(

        "notas",

        JSON.stringify(notas)

    );

}



// ======================================
// DATA FORMATADA
// ======================================
function pegarDataHora(){

    let agora = new Date();


    return agora.toLocaleDateString("pt-BR")

    +

    " às "

    +

    agora.toLocaleTimeString("pt-BR", {

        hour:"2-digit",

        minute:"2-digit"

    });

}



// ======================================
// CRIAR NOTA
// ======================================
function criarNota(){

    let titulo =

        document
        .getElementById("tituloNota")
        .value
        .trim();


    let conteudo =

        document
        .getElementById("conteudoNota")
        .value
        .trim();




    // impedir vazio
    if(titulo === "" || conteudo === ""){

        alert("Preencha todos os campos");

        return;

    }




    // objeto nota
    let novaNota = {

        id: Date.now(),

        titulo: titulo,

        conteudo: conteudo,

        criadaEm: pegarDataHora(),

        editadaEm: null

    };




    // adicionar
    notas.push(novaNota);




    // salvar
    salvarStorage();




    // atualizar tela
    mostrarNotas();




    // limpar
    document.getElementById("tituloNota").value = "";

    document.getElementById("conteudoNota").value = "";

}



// ======================================
// MOSTRAR NOTAS
// ======================================
function mostrarNotas(){

    let lista =

        document.getElementById("listaNotas");


    lista.innerHTML = "";



    notas.forEach(function(nota){

        criarNotaVisual(nota);

    });

}



// ======================================
// CRIAR VISUALMENTE
// ======================================
function criarNotaVisual(notaObjeto){

    // NOTA
    let nota =

        document.createElement("div");

    nota.classList.add("nota");



    // TÍTULO
    let titulo =

        document.createElement("h3");

    titulo.innerText =
        notaObjeto.titulo;



    // CONTEÚDO
    let conteudo =

        document.createElement("p");

    conteudo.innerText =
        notaObjeto.conteudo;



    // INFORMAÇÕES
    let info =

        document.createElement("div");

    info.classList.add("infoNota");



    // texto info
    info.innerHTML = `

        <strong>Criado:</strong>
        ${notaObjeto.criadaEm}

        <br><br>

        <strong>Editado:</strong>
        ${notaObjeto.editadaEm || "Nunca"}

    `;




    // ÁREA BOTÕES
    let botoes =

        document.createElement("div");

    botoes.classList.add("botoesNota");




    // ======================================
    // EDITAR
    // ======================================
    let editar =

        document.createElement("button");

    editar.innerText = "Editar";



    editar.onclick = function(){

        let novoTitulo = prompt(

            "Editar título:",

            notaObjeto.titulo

        );


        if(novoTitulo === null){

            return;

        }



        let novoConteudo = prompt(

            "Editar conteúdo:",

            notaObjeto.conteudo

        );


        if(novoConteudo === null){

            return;

        }



        notaObjeto.titulo =
            novoTitulo;


        notaObjeto.conteudo =
            novoConteudo;


        notaObjeto.editadaEm =
            pegarDataHora();




        salvarStorage();

        mostrarNotas();

    };





    // ======================================
    // EXCLUIR
    // ======================================
    let excluir =

        document.createElement("button");

    excluir.innerText = "Excluir";



    excluir.onclick = function(){

        notas = notas.filter(function(item){

            return item.id !== notaObjeto.id;

        });


        salvarStorage();

        mostrarNotas();

    };




    // adicionar botões
    botoes.appendChild(editar);

    botoes.appendChild(excluir);




    // adicionar elementos
    nota.appendChild(titulo);

    nota.appendChild(conteudo);

    nota.appendChild(info);

    nota.appendChild(botoes);




    // adicionar na tela
    document
        .getElementById("listaNotas")
        .appendChild(nota);

}



// ======================================
// INICIAR
// ======================================
carregarNotas();