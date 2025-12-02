// auth.js - Sistema de autenticação e cadastro para Sliced
import { db } from './firebase-config.js';
import { collection, addDoc, serverTimestamp } from 'https://www.gstatic.com/firebasejs/10.7.1/firebase-firestore.js';

// Função de Login (placeholder - pode ser expandida futuramente)
window.handleLogin = async function(event) {
    event.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    
    try {
        // Por enquanto, apenas mostra mensagem
        // Futuramente pode integrar com Firebase Auth
        window.showMessage('Funcionalidade de login será implementada em breve', 'error');
    } catch (error) {
        console.error('Erro no login:', error);
        window.showMessage('Erro ao fazer login. Tente novamente.', 'error');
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
            status: (tipo === 'Afiliado' || seguidores >= 10000) ? 'aprovado' : 'em_analise'
        };
        
        // Salvar no Firestore
        const docRef = await addDoc(collection(db, 'SLICED-OFICIAL'), userData);
        console.log('Cadastro criado com ID:', docRef.id);
        
        // Salvar nome no localStorage para usar na página demo
        localStorage.setItem('sliced_user_name', nomeCompleto);
        
        // Verificar critérios de aprovação
        // Afiliados são sempre aprovados para demo
        // Influencers precisam de 10k+ seguidores
        const isAfiliado = tipo === 'Afiliado';
        const isInfluencerQualificado = tipo === 'Influencer' && seguidores >= 10000;
        
        if (isAfiliado || isInfluencerQualificado) {
            // Redirecionar para demo.html
            window.showMessage('Cadastro realizado com sucesso! Redirecionando...', 'success');
            setTimeout(() => {
                window.location.href = '/inicio/demo.html';
            }, 2000);
        } else {
            // Mostrar mensagem personalizada para influencers com menos de 10k
            window.showMessage(
                `Cadastro realizado com sucesso! A equipe Sliced entrará em contato em até 24 horas através do WhatsApp ${whatsapp} para analisar sua candidatura. Obrigado pelo interesse!`,
                'success'
            );
            
            // Limpar formulário após 5 segundos
            setTimeout(() => {
                document.getElementById('cadastro-form').querySelector('form').reset();
                window.hideMessage();
            }, 5000);
        }
        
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
