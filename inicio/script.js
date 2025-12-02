/**
 * script.js
 * 
 * Este arquivo contém toda a lógica de interatividade para o site Sliced.
 * Responsabilidades:
 * 1. Controle da tela de abertura (loading screen).
 * 2. Efeito de "fade-in" para elementos ao rolar a página.
 * 3. Destaque do link ativo na barra de navegação inferior conforme a rolagem.
 */

// --- LÓGICA DA TELA DE ABERTURA (LOADING) ---
// Esta parte do código é executada imediatamente para controlar a tela de abertura.
const loadingScreen = document.getElementById('loading-screen');

if (loadingScreen) {
    // Duração total da tela de abertura em milissegundos
    const loadingDuration = 4000; // 4 segundos

    // Duração da animação de fade-out (deve corresponder ao CSS: transition: opacity 0.5s)
    const fadeOutDuration = 500;

    // Função para esconder a tela de abertura
    const hideLoadingScreen = () => {
        loadingScreen.classList.add('hidden');

        // Opcional: Remove o elemento do DOM após a animação de fade-out para limpar a estrutura.
        setTimeout(() => {
            const screenExists = document.getElementById('loading-screen');
            if (screenExists) {
                screenExists.parentNode.removeChild(screenExists);
            }
        }, fadeOutDuration);
    };

    // Inicia o timer para esconder a tela após a duração definida.
    setTimeout(hideLoadingScreen, loadingDuration);
}


// --- LÓGICA PRINCIPAL (APÓS O CARREGAMENTO DO DOM) ---
// O restante do código espera o DOM estar completamente carregado para garantir que todos os elementos existam.
document.addEventListener('DOMContentLoaded', () => {

    // --- LÓGICA DE DESTAQUE DA NAVBAR ---
    const sections = document.querySelectorAll('main section[id]');
    const navLinks = document.querySelectorAll('.bottom-navbar a');

    // Verifica se os elementos necessários para a navbar existem
    if (navLinks.length > 0 && sections.length > 0) {
        const observerOptionsNav = {
            root: null, // A viewport é a raiz
            rootMargin: '-40% 0px -40% 0px', // Ativa quando a seção está no meio da tela (20% centrais)
            threshold: 0
        };

        const observerCallbackNav = (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const id = entry.target.getAttribute('id');

                    // Remove a classe 'active' de todos os links
                    navLinks.forEach(link => link.classList.remove('active'));

                    // Adiciona a classe 'active' ao link correspondente
                    const activeLink = document.querySelector(`.bottom-navbar a[href="#${id}"]`);
                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        };

        // Cria e inicia o observador para as seções
        const navObserver = new IntersectionObserver(observerCallbackNav, observerOptionsNav);
        sections.forEach(section => navObserver.observe(section));

        // Define o link 'home' como ativo no carregamento inicial da página
        const homeLink = document.querySelector('.bottom-navbar a[href="#hero"]');
        if (homeLink && window.scrollY < 100) { // Apenas se estiver no topo
            homeLink.classList.add('active');
        }
    }

    // --- LÓGICA DO EFEITO FADE-IN ---
    const fadeElements = document.querySelectorAll('.fade-in-element');

    // Verifica se existem elementos para o efeito de fade-in
    if (fadeElements.length > 0) {
        const observerOptionsFade = {
            threshold: 0.1 // Ativa quando pelo menos 10% do elemento está visível
        };

        const observerCallbackFade = (entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Adiciona a classe 'visible' para acionar a animação CSS
                    entry.target.classList.add('visible');

                    // Para de observar o elemento uma vez que ele já está visível (otimização)
                    observer.unobserve(entry.target);
                }
            });
        };

        // Cria e inicia o observador para os elementos de fade-in
        const fadeObserver = new IntersectionObserver(observerCallbackFade, observerOptionsFade);
        fadeElements.forEach(el => fadeObserver.observe(el));
    }

}); // Fim do listener DOMContentLoaded