# Sistema de Autenticação Administrativa - SLICED

## 📋 Visão Geral

Este documento descreve o sistema de autenticação implementado para acesso ao dashboard administrativo da plataforma SLICED.

## 🔐 Credenciais de Acesso

**Email:** sliced-brasil@gmail.com  
**Senha:** 185520

## 🎯 Como Acessar

1. Acesse a página inicial (`index.html`)
2. Clique **duas vezes** no logo da SLICED no header
3. Um modal de login será exibido
4. Insira as credenciais acima
5. Você será redirecionado automaticamente para o dashboard

## 🛡️ Segurança Implementada

### 1. Hash SHA-256
As credenciais são protegidas usando o algoritmo de hash SHA-256:
- As senhas **nunca** são armazenadas em texto plano no código
- Durante o login, as credenciais fornecidas são convertidas em hash
- Os hashes são comparados para validar a autenticação
- Mesmo que alguém tenha acesso ao código-fonte, não conseguirá ver a senha diretamente

### 2. Session Storage
- Após login bem-sucedido, um token de sessão é gerado
- O token é armazenado no `sessionStorage` do navegador
- O token é válido apenas durante a sessão atual do navegador
- Ao fechar o navegador, a sessão expira automaticamente

### 3. Proteção do Dashboard
- O dashboard verifica automaticamente se existe um token de sessão válido
- Sem autenticação, o acesso é negado e o usuário é redirecionado
- Não é possível acessar o dashboard diretamente pela URL sem estar autenticado

## 📁 Arquivos do Sistema

### `/inicio/auth.js`
Contém toda a lógica de autenticação:
- Detecção de duplo clique no logo
- Gerenciamento do modal de login
- Validação de credenciais com hash
- Geração de token de sessão
- Funções de logout

### `/index.html`
Página principal com:
- Modal de login integrado
- Referência ao script de autenticação
- Estilos CSS para o modal

### `/inicio/style.css`
Estilos do modal de login:
- Design moderno e responsivo
- Animações suaves
- Feedback visual para erros

### `/dashboard/dashboard.html`
Dashboard protegido com:
- Verificação automática de autenticação
- Redirecionamento se não autenticado
- Exibição do email do admin logado

## 🔧 Funcionalidades

### Modal de Login
- **Abertura:** Duplo clique no logo
- **Fechamento:** 
  - Botão X
  - Clicar fora do modal
  - Tecla ESC
- **Validação:**
  - Campos obrigatórios
  - Formato de email válido
  - Feedback de erros em tempo real

### Dashboard
- Acesso restrito apenas a usuários autenticados
- Exibição do nome do admin no título
- Função de logout disponível

## 🚀 Melhorias Futuras Sugeridas

1. **Múltiplos Usuários:** Implementar sistema com banco de dados para múltiplos admins
2. **Recuperação de Senha:** Sistema de reset de senha via email
3. **2FA:** Autenticação de dois fatores para maior segurança
4. **Logs de Acesso:** Registrar tentativas de login e acessos ao dashboard
5. **Expiração de Sessão:** Timeout automático após período de inatividade
6. **Níveis de Permissão:** Diferentes níveis de acesso (admin, moderador, etc.)

## ⚠️ Notas Importantes

- As credenciais estão codificadas no arquivo `auth.js` usando hash
- Para alterar as credenciais, você precisará gerar novos hashes SHA-256
- O sistema atual é adequado para um único administrador
- Para produção com múltiplos usuários, recomenda-se implementar autenticação via backend

## 🔄 Como Alterar as Credenciais

Se você precisar alterar o email ou senha:

1. Abra o console do navegador (F12)
2. Execute o seguinte código para gerar o hash da nova senha:

```javascript
async function generateHash(text) {
    const encoder = new TextEncoder();
    const data = encoder.encode(text);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Exemplo de uso:
generateHash('sua_nova_senha').then(hash => console.log(hash));
generateHash('novo_email@exemplo.com').then(hash => console.log(hash));
```

3. Substitua os hashes no arquivo `/inicio/auth.js` nas linhas onde as credenciais são verificadas

## 📞 Suporte

Para dúvidas ou problemas com o sistema de autenticação, entre em contato com a equipe de desenvolvimento.

---

**Última atualização:** Dezembro 2025  
**Versão:** 1.0
