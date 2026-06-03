/* ==========================================================================
   1. CAPTURA DE ELEMENTOS DO DOM (document.querySelector)
   ========================================================================== */
const formulario = document.querySelector('#formulario-mip');
const campoCultura = document.querySelector('#cultura');
const campoSintoma = document.querySelector('#sintoma');
const campoArea = document.querySelector('#area');
const painelResultado = document.querySelector('#painel-resultado');

/* ==========================================================================
   2. ADIÇÃO DO ESCUTADOR DE EVENTOS (addEventListener)
   ========================================================================== */
formulario.addEventListener('submit', function (event) {
    // Evita o comportamento padrão de recarregar a página ao enviar o formulário
    event.preventDefault();

    // Captura e limpa os valores digitados/selecionados
    const cultura = campoCultura.value;
    const sintoma = campoSintoma.value;
    const areaTexto = campoArea.value.trim();
    const areaNumerica = parseFloat(areaTexto);

    /* ==========================================================================
       3. VALIDAÇÃO ESTRITA DE DADOS (Prevenção de Bugs e UX de Erro)
       ========================================================================== */
    // Regra A: Verifica se há campos vazios (mesmo com o 'required' do HTML)
    if (!cultura || !sintoma || areaTexto === "") {
        exibirErro("Por favor, preencha todos os campos do formulário antes de analisar.");
        return; // Interrompe a execução do código
    }

    // Regra B: Verifica se o valor inserido na área é um número válido (não
