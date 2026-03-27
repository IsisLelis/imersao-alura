// ========================================
// Script para gerenciar Dark/Light Mode + perfil ativo
// ========================================

// Função para aplicar o tema no documento
function applyTheme(theme) {
    const html = document.documentElement;

    if (theme === 'light') {
        html.classList.add('light-mode');
    } else {
        html.classList.remove('light-mode');
    }

    localStorage.setItem('theme', theme);
    updateThemeIcon(theme);
}

function updateThemeIcon(theme) {
    const themeIcon = document.querySelector('.theme-icon');
    if (!themeIcon) return;

    themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
}

function toggleTheme() {
    const currentTheme = localStorage.getItem('theme') || 'dark';
    const newTheme = currentTheme === 'light' ? 'dark' : 'light';
    applyTheme(newTheme);
}

// Inicialização ao carregar a página
document.addEventListener('DOMContentLoaded', function () {
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const theme = savedTheme || (prefersDark ? 'dark' : 'light');

    applyTheme(theme);

    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    const profileLinks = document.querySelectorAll('.profiles a');
    profileLinks.forEach(link => {
        const profileName = link.dataset.profileName;
        const profileImg = link.dataset.profileImg;

        if (profileName && profileImg) {
            link.addEventListener('click', () => {
                localStorage.setItem('perfilAtivoNome', profileName);
                localStorage.setItem('perfilAtivoImagem', "../" + profileImg);
            });
        }
    });
});
