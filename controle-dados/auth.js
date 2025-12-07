// auth.js - Sistema de autenticação e cadastro para Sliced
import { db } from './firebase-config.js';
import { collection, addDoc, serverTimestamp, query, where, getDocs } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Função de Login - Busca usuário no Firestore
window.handleLogin = async function(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value.trim();
    const password = document.getElementById('login-password').value;
    
    // Validações básicas
    if (!email || !password) {
        window.showMessage('Por favor, preencha todos os campos.', 'error');
        return;
    }
    
    try {
        // Mostrar loading
        const submitBtn = event.target.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="material-symbols-outlined">hourglass_empty</span> Verificando...';
        submitBtn.disabled = true;
        
        // Buscar usuário no Firestore pela coleção SLICED-OFICIAL
        const q = query(
            collection(db, 'SLICED-OFICIAL'), 
            where('emailProfissional', '==', email)
        );
        
        const querySnapshot = await getDocs(q);
        
        if (querySnapshot.empty) {
            // Usuário não encontrado
            window.showMessage('E-mail não encontrado. Cadastre-se primeiro!', 'error');
            submitBtn.innerHTML = originalBtnText;
            submitBtn.disabled = false;
            return;
        }
        
        // Usuário encontrado
        let userData = null;
        let userId = null;
        
        querySnapshot.forEach((doc) => {
            userData = doc.data();
            userId = doc.id;
        });
        
        // Todos os usuários são aprovados automaticamente
        // Não há mais verificação de status
        
        // Login bem-sucedido - Salvar dados no localStorage
        localStorage.setItem('sliced_user_id', userId);
        localStorage.setItem('sliced_user_name', userData.nomeCompleto);
        localStorage.setItem('sliced_user_email', userData.emailProfissional);
        localStorage.setItem('sliced_user_type', userData.tipo);
        localStorage.setItem('sliced_user_logged_in', 'true');
        
        // Mostrar mensagem de sucesso
        window.showMessage('Login realizado com sucesso! Redirecionando...', 'success');
        
        // Redirecionar para a página demo após 1.5 segundos
        setTimeout(() => {
            window.location.href = '/inicio/demo.html';
        }, 1500);
        
    } catch (error) {
        console.error('Erro no login:', error);
        window.showMessage('Erro ao fazer login. Tente novamente.', 'error');
        
        // Restaurar botão
        const submitBtn = event.target.querySelector('button[type="submit"]');
        submitBtn.innerHTML = '<span class="material-symbols-outlined">login</span> Entrar';
        submitBtn.disabled = false;
    }
};

// Função de Cadastro
window.handleCadastro = async function(event) {
    event.preventDefault();
    
    try {
        // Coletar dados do formulário
        const tipo = document.querySelector('input[name="tipo"]:checked').value;
        const nomeCompleto = document.getElementById('nome-completo').value;
        const emailProfissional = document.getElementById('email-profissional').value;
        const whatsappRaw = document.getElementById('whatsapp').value;
        // Remove formatação do WhatsApp (salva apenas números)
        const whatsapp = whatsappRaw.replace(/\D/g, '');
        const plataforma = document.getElementById('plataforma').value;
        const nomePerfil = document.getElementById('nome-perfil').value;
        const seguidores = parseInt(document.getElementById('seguidores').value);
        const termosAceitos = document.getElementById('termos').checked;
        
        // Validar termos
        if (!termosAceitos) {
            window.showMessage('Você precisa aceitar os termos e condições', 'error');
            return;
        }
        
        // Criar objeto de dados do usuário
        // TODOS os usuários são aprovados automaticamente
        const userData = {
            tipo: tipo,
            nomeCompleto: nomeCompleto,
            emailProfissional: emailProfissional,
            whatsapp: whatsapp,
            plataforma: plataforma,
            nomePerfil: nomePerfil,
            seguidores: seguidores,
            termosAceitos: termosAceitos,
            dataCadastro: serverTimestamp(),
            status: 'aprovado' // Todos aprovados automaticamente
        };
        
        // Salvar no Firestore
        const docRef = await addDoc(collection(db, 'SLICED-OFICIAL'), userData);
        console.log('Cadastro criado com ID:', docRef.id);
        
        // Salvar dados no localStorage
        localStorage.setItem('sliced_user_id', docRef.id);
        localStorage.setItem('sliced_user_name', nomeCompleto);
        localStorage.setItem('sliced_user_email', emailProfissional);
        localStorage.setItem('sliced_user_type', tipo);
        localStorage.setItem('sliced_user_logged_in', 'true');
        
        // TODOS os usuários são redirecionados para a demo
        window.showMessage('Cadastro realizado com sucesso! Redirecionando...', 'success');
        setTimeout(() => {
            window.location.href = '/inicio/demo.html';
        }, 2000);
        
    } catch (error) {
        console.error('Erro ao cadastrar:', error);
        window.showMessage('Erro ao realizar cadastro. Tente novamente.', 'error');
    }
};

console.log('Auth.js carregado com sucesso!');

// Função para lidar com o formulário de investidor
window.handleInvestidor = async function(event) {
    event.preventDefault();
    
    try {
        const nomeCompleto = document.getElementById('nome-investidor').value;
        const emailProfissional = document.getElementById('email-investidor').value;
        const perfilInvestidor = document.getElementById('perfil-investidor').value;
        
        const investidorData = {
            tipo: 'Investidor',
            nomeCompleto: nomeCompleto,
            emailProfissional: emailProfissional,
            perfilInvestidor: perfilInvestidor,
            dataSolicitacao: serverTimestamp(),
            status: 'proposta_recebida'
        };

        // Salvar em uma coleção DIFERENTE para separar dos usuários comuns
        // Coleção: SLICED-OFICIAL-INVESTIDORES
        const docRef = await addDoc(collection(db, 'SLICED-OFICIAL-INVESTIDORES'), investidorData);
        console.log('Proposta de investimento salva com ID:', docRef.id);

        // Mostrar mensagem personalizada
        const formContainer = document.querySelector('.form-card');
        if (formContainer) {
            formContainer.innerHTML = `
                <div style="text-align: center; padding: 20px;">
                    <span class="material-symbols-outlined" style="font-size: 64px; color: var(--primary-color); margin-bottom: 20px;">check_circle</span>
                    <h2 style="margin-bottom: 15px;">Proposta Recebida!</h2>
                    <p style="color: var(--text-secondary); font-size: 1.1rem;">
                        Recebemos seu interesse na Sliced. Nossa equipe de relações com investidores analisará seu perfil e entrará em contato em até <strong>48 horas</strong>.
                    </p>
                    <a href="/inicio/index.html" class="submit-button" style="margin-top: 30px; text-decoration: none; display: inline-flex;">Voltar ao Início</a>
                </div>
            `;
        }

    } catch (error) {
        console.error('Erro ao salvar proposta:', error);
        alert('Erro ao enviar proposta. Por favor, tente novamente.');
    }
};
