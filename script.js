
// ============ 1. MODO ESCURO ============ //

// DICA: Busca o botão de tema no HTML pelo seu ID
const btnTema = document.getElementById('btn-tema');

// DICA: Verifica se o botão existe antes de adicionar o evento
if (btnTema) {

    // DICA: Executa uma função quando o botão é clicado
    btnTema.addEventListener('click', () => {

        // DICA: Adiciona ou remove a classe dark-mode do body
        document.body.classList.toggle('dark-mode');

        // DICA: Verifica qual tema está ativo para alterar o texto do botão
        if (document.body.classList.contains('dark-mode')) {

            btnTema.textContent = '☀️ Modo Claro';

        } else {

            btnTema.textContent = '🌙 Modo Escuro';

        }

    });

}


// ============ 2. FILTRO DE HABILIDADES ============ //

// DICA: Busca todos os botões de filtro do HTML
const botoesFiltro = document.querySelectorAll('.filtro-btn');

// DICA: Busca todas as habilidades da lista
const skills = document.querySelectorAll('.skill');

// DICA: Percorre todos os botões para adicionar um evento de clique
botoesFiltro.forEach(botao => {

    botao.addEventListener('click', () => {

        // DICA: Descobre qual categoria foi selecionada
        const categoria = botao.dataset.categoria;

        // DICA: Percorre todas as habilidades para verificar sua categoria
        skills.forEach(skill => {

            // DICA: Mostra todas as habilidades ou apenas as da categoria escolhida
            if (
                categoria === 'todas' ||
                skill.dataset.categoria === categoria
            ) {

                skill.classList.remove('escondido');

            } else {

                skill.classList.add('escondido');

            }

        });

        // DICA: Remove a classe ativo de todos os botões
        botoesFiltro.forEach(bnt => {

            bnt.classList.remove('ativo');

        });

        // DICA: Adiciona a classe ativo ao botão selecionado
        botao.classList.add('ativo');

    });

});
