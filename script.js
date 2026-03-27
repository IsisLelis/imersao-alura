// ========================================
// Script para gerenciar Dark/Light Mode
// ========================================

// Função para aplicar o tema no documento
function applyTheme(theme) {
    // Obtém o elemento raiz do documento
    const html = document.documentElement;

    // Se o tema for light, adiciona a classe 'light-mode', caso contrário remove
    if (theme === 'light') {
        html.classList.add('light-mode');
    } else {
        html.classList.remove('light-mode');
    }

    // Salva a preferência no localStorage para persistência entre sessões
    localStorage.setItem('theme', theme);

    // Atualiza o ícone do botão de alternância
    updateThemeIcon(theme);
}

// Função para atualizar o ícone do botão conforme o tema
function updateThemeIcon(theme) {
    // Obtém o elemento do ícone do botão
    const themeIcon = document.querySelector('.theme-icon');

    // Se o tema é light, mostra ícone de lua (para alternar para dark)
    // Se o tema é dark, mostra ícone de sol (para alternar para light)
    if (theme === 'light') {
        themeIcon.textContent = '🌙'; // Ícone de lua (alterna para dark)
    } else {
        themeIcon.textContent = '☀️'; // Ícone de sol (alterna para light)
    }
}

// Função para alternar entre dark e light mode
function toggleTheme() {
    // Obtém o tema atual do localStorage ou usa 'dark' como padrão
    const currentTheme = localStorage.getItem('theme') || 'dark';

    // Define o novo tema (oposto do atual)
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';

    // Aplica o novo tema
    applyTheme(newTheme);
}

// ========================================
// Inicialização ao carregar a página
// ========================================

document.addEventListener('DOMContentLoaded', function () {
    // Obtém o tema salvo ou verifica a preferência do sistema
    const savedTheme = localStorage.getItem('theme');

    // Detecta a preferência de tema do sistema operacional
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;

    // Define o tema: usa o salvo, caso contrário usa a preferência do sistema
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');

    // Aplica o tema ao carregar a página
    applyTheme(theme);

    // Obtém o botão de alternância de tema
    const themeToggle = document.getElementById('theme-toggle');

    // Adiciona um listener para alternar o tema quando o botão for clicado
    themeToggle.addEventListener('click', toggleTheme);
});
