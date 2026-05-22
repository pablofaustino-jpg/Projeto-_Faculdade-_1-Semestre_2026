// ARRAY
let metas = [];


// CARREGAR
function carregarMetas(){

    let metasSalvas =
        localStorage.getItem("metas");


    if(metasSalvas){

        metas = JSON.parse(metasSalvas);

    }

    mostrarMetas();

}


// SALVAR
function salvarMetas(){

    localStorage.setItem(

        "metas",

        JSON.stringify(metas)

    );

}


// ADICIONAR
function adicionarMeta(){

    let texto =
        document.getElementById("metatxt")
        .value
        .trim();


    let data =
        document.getElementById("dataMeta")
        .value;


    let hora =
        document.getElementById("horaMeta")
        .value;


    // impedir vazio
    if(texto === ""){

        alert("Digite uma meta");

        return;

    }


    // objeto
    let novaMeta = {

        id: Date.now(),

        texto: texto,

        data: data,

        hora: hora

    };


    // adicionar
    metas.push(novaMeta);


    // salvar
    salvarMetas();


    // atualizar
    mostrarMetas();


    // limpar
    document.getElementById("metatxt").value = "";

    document.getElementById("dataMeta").value = "";

    document.getElementById("horaMeta").value = "";

}



// MOSTRAR
function mostrarMetas(){

    let lista =
        document.getElementById("lista");


    lista.innerHTML = "";


    metas.forEach(function(meta){

        criarMeta(meta);

    });

}



// CRIAR META
function criarMeta(metaObjeto){

    // ITEM
    let item =
        document.createElement("div");

    item.classList.add("item-meta");


    // TEXTO
    let texto =
        document.createElement("span");

    texto.innerText =
        metaObjeto.texto;


    // DATA
    let dataHora =
        document.createElement("small");

    dataHora.innerText =
        metaObjeto.data +
        " - " +
        metaObjeto.hora;


    // BOTÕES
    let areaBotoes =
        document.createElement("div");

    areaBotoes.classList.add("botoes-meta");


    // EDITAR
    let editar =
        document.createElement("button");

    editar.innerText = "Editar";


    editar.onclick = function(){

        let novoTexto = prompt(

            "Editar meta:",

            metaObjeto.texto

        );


        if(novoTexto === null){

            return;

        }


        if(novoTexto.trim() === ""){

            alert("Digite um texto válido");

            return;

        }


        metaObjeto.texto = novoTexto;

        salvarMetas();

        mostrarMetas();

    };


    // REMOVER
    let remover =
        document.createElement("button");

    remover.innerText = "Remover";


    remover.onclick = function(){

        metas = metas.filter(function(item){

            return item.id !== metaObjeto.id;

        });

        salvarMetas();

        mostrarMetas();

    };


    // ADICIONAR
    areaBotoes.appendChild(editar);

    areaBotoes.appendChild(remover);


    item.appendChild(texto);

    item.appendChild(dataHora);

    item.appendChild(areaBotoes);


    document
        .getElementById("lista")
        .appendChild(item);

}


// INICIAR
carregarMetas();