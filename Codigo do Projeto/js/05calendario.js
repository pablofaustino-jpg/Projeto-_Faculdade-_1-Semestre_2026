// ======================================
// ELEMENTOS
// ======================================
const calendario =
document.getElementById("calendario");

const mesAno =
document.getElementById("mesAno");

const dataSelecionadaTexto =
document.getElementById("dataSelecionada");

const agendaHoras =
document.getElementById("agendaHoras");



// ======================================
// DATA ATUAL
// ======================================
let data = new Date();



// ======================================
// MESES
// ======================================
const meses = [

"Janeiro",
"Fevereiro",
"Março",
"Abril",
"Maio",
"Junho",
"Julho",
"Agosto",
"Setembro",
"Outubro",
"Novembro",
"Dezembro"

];



// ======================================
// PEGAR TAREFAS
// ======================================
function pegarTarefas(){

    let tarefas =
        localStorage.getItem("tarefas");


    if(tarefas){

        return JSON.parse(tarefas);

    }

    return [];

}



// ======================================
// PEGAR METAS
// ======================================
function pegarMetas(){

    let metas =
        localStorage.getItem("metas");


    if(metas){

        return JSON.parse(metas);

    }

    return [];

}



// ======================================
// GERAR CALENDÁRIO
// ======================================
function gerarCalendario(){

    calendario.innerHTML = "";


    const ano =
        data.getFullYear();

    const mes =
        data.getMonth();


    mesAno.innerText =
        `${meses[mes]} ${ano}`;


    const primeiroDia =
        new Date(ano, mes, 1).getDay();


    const ultimoDia =
        new Date(ano, mes + 1, 0).getDate();


    // espaços vazios
    for(let i = 0; i < primeiroDia; i++){

        calendario.innerHTML +=
            `<div class="vazio"></div>`;

    }



    // dias do mês
    for(let dia = 1; dia <= ultimoDia; dia++){

        // data formatada
        let dataCompleta =

            `${ano}-${String(mes+1).padStart(2,"0")}-${String(dia).padStart(2,"0")}`;


        // verificar eventos
        let tarefas = pegarTarefas();

        let metas = pegarMetas();


        let possuiEvento =

            tarefas.some(t => t.data === dataCompleta)

            ||

            metas.some(m => m.data === dataCompleta);



        calendario.innerHTML += `

            <div
                class="dia ${possuiEvento ? "temEvento" : ""}"
                onclick="selecionarDia(${dia})"
            >

                ${dia}

            </div>

        `;

    }

}



// ======================================
// MÊS ANTERIOR
// ======================================
function mesAnterior(){

    data.setMonth(
        data.getMonth() - 1
    );

    gerarCalendario();

}



// ======================================
// PRÓXIMO MÊS
// ======================================
function proximoMes(){

    data.setMonth(
        data.getMonth() + 1
    );

    gerarCalendario();

}



// ======================================
// SELECIONAR DIA
// ======================================
function selecionarDia(dia){

    const mes =
        data.getMonth() + 1;

    const ano =
        data.getFullYear();


    const dataFormatada =

        `${ano}-${String(mes).padStart(2,"0")}-${String(dia).padStart(2,"0")}`;


    dataSelecionadaTexto.innerText =

        `${dia}/${mes}/${ano}`;


    abrirAgenda(dataFormatada);

}



// ======================================
// ABRIR AGENDA
// ======================================
function abrirAgenda(dataSelecionada){

    agendaHoras.innerHTML = "";


    let tarefas = pegarTarefas();

    let metas = pegarMetas();


    // filtrar tarefas
    let tarefasDia = tarefas.filter(function(item){

        return item.data === dataSelecionada;

    });


    // filtrar metas
    let metasDia = metas.filter(function(item){

        return item.data === dataSelecionada;

    });




    // ======================================
    // MOSTRAR TAREFAS
    // ======================================
    if(tarefasDia.length > 0){

        let titulo =
            document.createElement("h4");

        titulo.innerText = "TAREFAS";

        agendaHoras.appendChild(titulo);


        tarefasDia.forEach(function(item){

            let evento =
                document.createElement("div");

            evento.classList.add("evento");


            evento.innerHTML = `

                <strong>${item.hora}</strong>
                - ${item.texto}

            `;


            agendaHoras.appendChild(evento);

        });

    }




    // ======================================
    // MOSTRAR METAS
    // ======================================
    if(metasDia.length > 0){

        let titulo =
            document.createElement("h4");

        titulo.innerText = "METAS";

        agendaHoras.appendChild(titulo);


        metasDia.forEach(function(item){

            let evento =
                document.createElement("div");

            evento.classList.add("metaEvento");


            evento.innerHTML = `

                <strong>${item.hora}</strong>
                - ${item.texto}

            `;


            agendaHoras.appendChild(evento);

        });

    }




    // ======================================
    // SEM EVENTOS
    // ======================================
    if(
        tarefasDia.length === 0
        &&
        metasDia.length === 0
    ){

        agendaHoras.innerHTML =

            "<p>Nenhum evento nesse dia.</p>";

    }

}



// ======================================
// INICIAR
// ======================================
gerarCalendario();