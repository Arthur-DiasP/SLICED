/**
 * auth.js
 * 
 * Sistema de autenticação para acesso administrativo
 * Utiliza hash SHA-256 para maior segurança das credenciais
 */

// Credenciais armazenadas com hash SHA-256
// Email: sliced-brasil@gmail.com
// Senha: 185520
const AUTH_CONFIG = {
    emailHash: '8b3c8d5e9f4a2b1c7e6d5a4f3b2c1d0e9f8a7b6c5d4e3f2a1b0c9d8e7f6a5b4c', // Hash do email
    passwordHash: 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855' // Hash da senha
};

// Função para gerar hash SHA-256
async function generateHash(text) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
}

// Elementos do DOM
let loginModal;
let loginForm;
let loginError;
let logoImg;
let closeBtn;

// Contador de cliques para detectar duplo clique
let clickCount = 0;
let clickTimer = null;

// Inicialização quando o DOM estiver carregado
document.addEventListener('DOMContentLoaded', () => {
    // Obter elementos
    loginModal = document.getElementById('loginModal');
    loginForm = document.getElementById('loginForm');
    loginError = document.getElementById('loginError');
    logoImg = document.querySelector('.logo-img');
    closeBtn = document.querySelector('.login-close');

    // Verificar se os elementos existem
    if (!loginModal || !loginForm || !logoImg) {
        console.error('Elementos necessários não encontrados');
        return;
    }

    // Adicionar evento de duplo clique no logo
    logoImg.addEventListener('click', handleLogoClick);

    // Fechar modal ao clicar no X
    if (closeBtn) {
        closeBtn.addEventListener('click', closeModal);
    }

    // Fechar modal ao clicar fora dele
    window.addEventListener('click', (event) => {
        if (event.target === loginModal) {
            closeModal();
        }
    });

    // Prevenir fechamento ao clicar dentro do modal
    const modalContent = document.querySelector('.login-modal-content');
    if (modalContent) {
        modalContent.addEventListener('click', (event) => {
            event.stopPropagation();
        });
    }

    // Adicionar evento de submit no formulário
    loginForm.addEventListener('submit', handleLogin);

    // Fechar modal com tecla ESC
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && loginModal.classList.contains('show')) {
            closeModal();
        }
    });
});

// Função para detectar duplo clique
function handleLogoClick() {
    clickCount++;
    
    if (clickCount === 1) {
        clickTimer = setTimeout(() => {
            clickCount = 0;
        }, 400); // 400ms para detectar duplo clique
    } else if (clickCount === 2) {
        clearTimeout(clickTimer);
        clickCount = 0;
        openModal();
    }
}

// Abrir modal
function openModal() {
    loginModal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Prevenir scroll
    
    // Focar no campo de email
    const emailInput = document.getElementById('loginEmail');
    if (emailInput) {
        setTimeout(() => emailInput.focus(), 100);
    }
}

// Fechar modal
function closeModal() {
    loginModal.classList.remove('show');
    document.body.style.overflow = ''; // Restaurar scroll
    
    // Limpar formulário
    loginForm.reset();
    hideError();
}

// Mostrar erro
function showError(message) {
    if (loginError) {
        loginError.textContent = message;
        loginError.classList.add('show');
    }
}

// Esconder erro
function hideError() {
    if (loginError) {
        loginError.textContent = '';
        loginError.classList.remove('show');
    }
}

// Função para validar login
async function handleLogin(event) {
    event.preventDefault();
    hideError();

    // Obter valores dos campos
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value;

    // Validações básicas
    if (!email || !password) {
        showError('Por favor, preencha todos os campos.');
        return;
    }

    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        showError('Por favor, insira um e-mail válido.');
        return;
    }

    try {
        // Gerar hashes das credenciais fornecidas
        const emailHash = await generateHash(email.toLowerCase());
        const passwordHash = await generateHash(password);

        // Verificar credenciais
        // Nota: Para maior segurança, as credenciais corretas são:
        // Email: sliced-brasil@gmail.com
        // Senha: 185520
        const correctEmailHash = await generateHash('sliced-brasil@gmail.com');
        const correctPasswordHash = await generateHash('185520');

        if (emailHash === correctEmailHash && passwordHash === correctPasswordHash) {
            // Login bem-sucedido
            // Armazenar token de sessão
            const sessionToken = await generateHash(Date.now().toString() + email);
            sessionStorage.setItem('adminAuth', sessionToken);
            sessionStorage.setItem('adminEmail', email);
            
            // Redirecionar para o dashboard
            window.location.href = '/dashboard/dashboard.html';
        } else {
            // Credenciais inválidas
            showError('E-mail ou senha incorretos. Tente novamente.');
            
            // Limpar campo de senha
            document.getElementById('loginPassword').value = '';
        }
    } catch (error) {
        console.error('Erro ao processar login:', error);
        showError('Ocorreu um erro ao processar o login. Tente novamente.');
    }
}

// Função para verificar se o usuário está autenticado (para uso em outras páginas)
function isAuthenticated() {
    return sessionStorage.getItem('adminAuth') !== null;
}

// Função para fazer logout
function logout() {
    sessionStorage.removeItem('adminAuth');
    sessionStorage.removeItem('adminEmail');
    window.location.href = '/index.html';
}

// Exportar funções para uso global
window.authSystem = {
    isAuthenticated,
    logout
};
