const btnAgendar = document.querySelector('#agendar');

btnAgendar.addEventListener("click", function(event){

    let form = document.querySelector('#modal__agendar');

    let consulta = obtemConsultaDoModal(form);

    adicionaConsultaNatabela(consulta);

    form.close();
});

function obtemConsultaDoModal(form){

    let consulta = {
        dtPedido: `${String(new Date().getDate()).padStart(2, '0')}/${String(new Date().getMonth() + 1).padStart(2, '0')}/${new Date().getFullYear()}`,
        nomeMedico: "Dr. fulano",
        dtConsulta: form.querySelector('#dtConsulta').value,
        tipoConsulta: form.querySelector('#tipoConsulta').value,
        statusConsulta: "consulta não realizada",
    }

    return consulta;
}

function adicionaConsultaNatabela(consulta){
    let consultaTr = montaTr(consulta);
    const tabela = document.querySelector('#consultaAgendada');
    tabela.append(consultaTr)
}

function montaTr(consulta){
    let consultaTr = document.createElement('tr');

    consultaTr.appendChild(montaTd(consulta.dtPedido));
    consultaTr.appendChild(montaTd(consulta.tipoConsulta));
    consultaTr.appendChild(montaTd(consulta.nomeMedico));
    consultaTr.appendChild(montaTd(consulta.dtConsulta));
    consultaTr.appendChild(montaTd(consulta.statusConsulta));

    return consultaTr;
}

function montaTd(dado){
    let td = document.createElement('td');
    td.textContent = dado;
    return td
}