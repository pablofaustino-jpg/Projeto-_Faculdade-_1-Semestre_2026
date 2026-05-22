// =========================
// ARRAY PRINCIPAL
// =========================
let tarefas = [];


// =========================
// DATA SELECIONADA
// =========================
let data = new Date();


// =========================
// PEGAR DATA FORMATADA
// =========================
function pegarDataSelecionada() {

    return data.toLocaleDateString("sv-SE");

}


// =========================
// MOSTRAR DATA NA TELA
// =========================
function mostrarData() {

    document.getElementById("Days").innerText =

        data.toLocaleDateString("pt-BR");

}



// =========================
// VOLTAR 1 DIA
// =========================
function Ontem() {

    data.setDate(
        data.getDate() - 1
    );

    mostrarData();

    mostrarTarefas();

}



// =========================
// AVANÇAR 1 DIA
// =========================
function Amanha() {

    data.setDate(
        data.getDate() + 1
    );

    mostrarData();

    mostrarTarefas();

}



// =========================
// CARREGAR LOCALSTORAGE
// =========================
function carregarTarefas() {

    let tarefasSalvas =

        localStorage.getItem("tarefas");


    // verifica se existe algo salvo
    if (tarefasSalvas) {

        tarefas = JSON.parse(tarefasSalvas);

    }


    mostrarTarefas();

}



// =========================
// SALVAR LOCALSTORAGE
// =========================
function salvarNoStorage() {

    localStorage.setItem(

        "tarefas",

        JSON.stringify(tarefas)

    );

}



// =========================
// ADICIONAR TAREFA
// =========================
function salvarEvento() {

    let conteudo =

        document
        .getElementById("tituloEvento")
        .value
        .trim();


    let hora =

        document
        .getElementById("horaEvento")
        .value;


    // impedir vazio
    if (conteudo === "") {

        alert("Digite uma tarefa");

        return;

    }


    // =========================
    // VALIDAÇÃO DE HORÁRIO
    // =========================

    let hojeReal =

        new Date().toLocaleDateString("sv-SE");


    // só valida horário se estiver no dia atual
    if (pegarDataSelecionada() === hojeReal) {

        let agora = new Date();

        let horaAtual =

            String(
                agora.getHours()
            ).padStart(2, "0");


        let minutoAtual =

            String(
                agora.getMinutes()
            ).padStart(2, "0");


        let horarioAtual =

            horaAtual + ":" + minutoAtual;


        // impedir horário passado
        if (hora < horarioAtual) {

            alert(
                "Você só pode criar tarefas do horário atual até 23:59"
            );

            return;
        }
    }


    // =========================
    // OBJETO DA TAREFA
    // =========================
    let novaTarefa = {

        id: Date.now(),

        texto: conteudo,

        hora: hora,

        data: pegarDataSelecionada(),

        concluida: false
    };


    // adicionar array
    tarefas.push(novaTarefa);


    // salvar
    salvarNoStorage();


    // atualizar tela
    mostrarTarefas();


    // limpar campos
    document.getElementById("tituloEvento").value = "";

    document.getElementById("horaEvento").value = "";

}



// =========================
// MOSTRAR TAREFAS DO DIA
// =========================
function mostrarTarefas() {

    let caixa =

        document.getElementById("caixadetarefas");


    // limpa tela
    caixa.innerHTML = "";


    // filtrar tarefas do dia selecionado
    let tarefasFiltradas =

        tarefas.filter(function(item){

            return item.data === pegarDataSelecionada();

        });


    // criar visualmente
    tarefasFiltradas.forEach(function(item){

        criarTarefaNaTela(item);

    });

}



// =========================
// CRIAR TAREFA VISUAL
// =========================
function criarTarefaNaTela(tarefaObjeto) {

    let tarefa =

        document.createElement("div");

    tarefa.classList.add("tarefa");


    // =========================
    // CHECKBOX
    // =========================
    let checkbox =

        document.createElement("input");

    checkbox.type = "checkbox";

    checkbox.checked =
        tarefaObjeto.concluida;


    checkbox.onchange = function(){

        tarefaObjeto.concluida =
            checkbox.checked;

        salvarNoStorage();

    };


    // =========================
    // TEXTO
    // =========================
    let texto =

        document.createElement("span");

    texto.innerText =

        tarefaObjeto.texto +
        " - " +
        tarefaObjeto.hora;


    // =========================
    // BOTÃO EXCLUIR
    // =========================
    let botao =

        document.createElement("button");

    botao.innerText = "Excluir";


    botao.onclick = function(){

        tarefas = tarefas.filter(function(item){

            return item.id !== tarefaObjeto.id;

        });

        salvarNoStorage();

        mostrarTarefas();

    };


    // =========================
    // ADICIONAR ELEMENTOS
    // =========================
    tarefa.appendChild(checkbox);

    tarefa.appendChild(texto);

    tarefa.appendChild(botao);


    // =========================
    // ADICIONAR NA TELA
    // =========================
    document
        .getElementById("caixadetarefas")
        .appendChild(tarefa);

}



// =========================
// INICIAR SISTEMA
// =========================
mostrarData();

carregarTarefas();