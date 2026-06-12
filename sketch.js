// Array expandido com foco no tema específico do projeto
const ideiasAgrinho = [
    "Uso de cisternas para captar água da chuva e usá-la na irrigação de hortas comunitárias.",
    "Plantio Direto na Palha: uma técnica que protege o solo contra o calor e evita a erosão.",
    "Instalação de painéis solares para gerar energia limpa nas bombas de água do campo.",
    "Reflorestamento de margens de rios para preservar as nascentes de água locais.",
    "Adoção da rotação de culturas para que o solo recupere seus nutrientes naturalmente.",
    "Uso de biofertilizantes e compostagem orgânica para diminuir o uso de compostos químicos.",
    "Uso de sensores de umidade no solo para aplicar água apenas quando necessário, evitando desperdícios."
];

const campoTexto = document.getElementById('texto-dica');
const botaoGerar = document.getElementById('btn-dica');

function gerarIdeia() {
    // Sorteia um item na lista de ideias
    const indexSorteado = Math.floor(Math.random() * ideiasAgrinho.length);
    
    // Insere o texto no HTML
    campoTexto.textContent = ideiasAgrinho[indexSorteado];
}

// Vincula a função ao clique do botão
botaoGerar.addEventListener('click', gerarIdeia);

// Dispara uma dica automática assim que a página abre
window.onload = gerarIdeia;