const dados = [
    { nome: "Polícia Militar", telefone: "190" },
    { nome: "Bombeiros (Corpo de Bombeiros)", telefone: "193" },
    { nome: "Disque Rio Contra a Corrupção", telefone: "(21) 2276-6556" },
    { nome: "SAMU (Serviço de Atendimento Médico de Urgência)", telefone: "192" },
    { nome: "Disque Transplante", telefone: "155" },
    { nome: "HemoRio", telefone: "(21) 2332-8611" },
    { nome: "Defesa Civil", telefone: "199" },
    { nome: "Disque Ambiente", telefone: "(21) 2334-7910" },
    { nome: "Detran-RJ", telefone: "(21) 3460-4040" },
    { nome: "Detran-DF", telefone: "154" },
    { nome: "Polícia Civil", telefone: "197" },
    { nome: "Procon", telefone: "151" },
    { nome: "Disque Cidadania e Direitos Humanos", telefone: "0800 023 4567" },
    { nome: "Prefeitura do Rio de Janeiro", telefone: "1746" },
    { nome: "Prefeitura de São Paulo", telefone: "156" },
    { nome: "Secretaria Estadual da Saúde de São Paulo", telefone: "(11) 3066-8000" },
    { nome: "Secretaria Municipal de Educação do Rio de Janeiro", telefone: "(21) 3460-1746" },
    { nome: "Defensoria Pública do Estado do Rio de Janeiro", telefone: "(21) 2332-6224" },
    { nome: "Defensoria Público do Estado de São Paulo", telefone: "0800 773 4340" },
    { nome: "Disque Direitos Humanos", telefone: "100" },
    { nome: "Conselhos Tutelares", telefone: "125" },
    { nome: "Serviços de Emergência no Mercosul", telefone: "128" },
    { nome: "Ministério da Cidadania - Atendimento a Dependentes Químicos", telefone: "132" },
    { nome: "Guarda Municipal", telefone: "153" },
    { nome: "Central de Atendimento à Mulher", telefone: "180" },
    { nome: "Disque Denúncia", telefone: "181" },
    { nome: "Marinha – Emergências Marítimas / Fluviais", telefone: "185" },
    { nome: "Linha da Vida - Ministério da Saúde", telefone: "188" },
    { nome: "Polícia Rodoviária Federal", telefone: "191" },
    { nome: "Polícia Federal", telefone: "194" },
    { nome: "SABESP", telefone: "195" },
    { nome: "Ministério da Saúde - Apoio COVID-19", telefone: "196" },
    { nome: "Polícia Rodoviária Estadual", telefone: "198" },
    { nome: "Prestadoras de Interesse Coletivo do STFC", telefone: "103" },
    { nome: "Acesso à Plataforma TUP", telefone: "104" },
    { nome: "Prestadoras de Interesse Coletivo do SMP/SME", telefone: "105" },
    { nome: "Prestadoras de Interesse Coletivo do SCEM", telefone: "106" },
    { nome: "Prestadoras de Água e Esgoto", telefone: "115" },
    { nome: "Prestadoras de Energia Elétrica", telefone: "116" },
    { nome: "Prestadoras de Distribuição de Gás Natural", telefone: "117" },
    { nome: "Transporte Público", telefone: "118" },
    { nome: "Ministério do Desenvolvimento Social", telefone: "121" },
    { nome: "Child Helpline", telefone: "123" },
    { nome: "Ministério Público", telefone: "127" },
    { nome: "Defensorias Públicas", telefone: "129" },
    { nome: "Hora Certa", telefone: "130" },
    { nome: "Anatel", telefone: "1331 / 1332" },
    { nome: "Despertador Automático", telefone: "134" },
    { nome: "INSS", telefone: "135" },
    { nome: "INSS - Atendimento ao RPPS", telefone: "1358" },
    { nome: "Sistema Único de Saúde - DISQUE SAÚDE", telefone: "136" },
    { nome: "Governo Federal", telefone: "138" },
    { nome: "BACEN - Banco Central do Brasil", telefone: "145" },
    { nome: "Receita Federal do Brasil", telefone: "146" },
    { nome: "EAD - TV Digital", telefone: "147" },
    { nome: "Justiça Eleitoral", telefone: "148" },
    { nome: "Vigilância Sanitária", telefone: "150" },
    { nome: "IBAMA", telefone: "152" },
    { nome: "Serviço Estadual", telefone: "155" },
    { nome: "Serviço Municipal", telefone: "156" },
    { nome: "Informações Sobre Emprego (SINE)", telefone: "157" },
    { nome: "Delegacias Regionais do Trabalho", telefone: "158" },
    { nome: "Poder Judiciário", telefone: "159" },
    { nome: "Administração Pública na Área de Saúde", telefone: "160" },
    { nome: "Disque Denúncia Sobre Atos do Governo", telefone: "161" },
    { nome: "Ouvidorias Públicas", telefone: "162" },
    { nome: "ANAC - Agência Nacional de Aviação Civil", telefone: "163" },
    { nome: "ANP - Agência Nacional do Petróleo, Gás Natural e Biocombustíveis", telefone: "164" },
    { nome: "Disque Idoso", telefone: "165" },
    { nome: "ANTT - Agência Nacional de Transportes Terrestre", telefone: "166" },
    { nome: "ANEEL - Agência Nacional de Energia Elétrica", telefone: "167" },
    { nome: "Petrobrás (Incidentes)", telefone: "168" },
    { nome: "Centro de Atendimento a Portadores de Necessidades Especiais", telefone: "142" },
    { nome: "Claro", telefone: "1052" },
    { nome: "Oi Móvel", telefone: "1053" },
    { nome: "TIM", telefone: "1056" },
    { nome: "Vivo", telefone: "1058" },
    { nome: "Unicel", telefone: "1059" },
    { nome: "Nextel", telefone: "1050" },
    { nome: "Embratel", telefone: "10699" },
    { nome: "Global Village Telecom - GVT", telefone: "10625" },
    { nome: "Sercomtel", telefone: "1051" },
    { nome: "Algar Celular", telefone: "1055" },
    { nome: "Oi Fixo", telefone: "10331" },
    { nome: "Light", telefone: "0800 021 0196" },
    { nome: "Enel São Paulo", telefone: "0800 72 72 120" },
    { nome: "Neoenergia Brasília", telefone: "116" },
    { nome: "Caesb", telefone: "115" },
    { nome: "Águas do Rio", telefone: "0800 195 0 195" },
];

function removerAcentos(texto) {
    return texto.normalize("NFD").replace(/[\u0300-\u036f]/g, "");
}

const input = document.getElementById("busca");
const sugestoesDiv = document.getElementById("sugestoes");
const resultadoDiv = document.getElementById("resultado");

input.addEventListener("input", function() {

    let valor = removerAcentos(input.value.trim().toLowerCase());
    sugestoesDiv.innerHTML = "";
    resultadoDiv.innerHTML = "";

    if (valor === "") return;

    let correspondencias = dados.filter(item =>
    removerAcentos(item.nome.toLowerCase()).includes(valor)
    );

    if (correspondencias.length > 0) {
        correspondencias.forEach(item => {
            let div = document.createElement("div");
            div.textContent = item.nome;
            div.onclick = function() {
                selecionar(item);
            };
            sugestoesDiv.appendChild(div);
        });
    } else {
        sugestoesDiv.innerHTML = "";
    }
});

function selecionar(item) {
    input.value = item.nome;
    sugestoesDiv.innerHTML = "";

    resultadoDiv.innerHTML = `
        <p><strong>${item.nome}</strong></p>
        <p>📞 ${item.telefone}</p>
    `;
}

input.addEventListener("keydown", function(e) {
    if (e.key === "Enter") {
        let valor = removerAcentos(input.value.trim().toLowerCase());

        let encontrado = dados.find(item =>
            removerAcentos(item.nome.toLowerCase()) === valor
        );

        sugestoesDiv.innerHTML = "";

        if (encontrado) {
            resultadoDiv.innerHTML = `
                <p><strong>${encontrado.nome}</strong></p>
                <p>📞 ${encontrado.telefone}</p>
            `;
        } else {
            resultadoDiv.innerHTML = `
                <p class="erro">Contato do órgão não encontrado.</p>
            `;
        }
    }
});