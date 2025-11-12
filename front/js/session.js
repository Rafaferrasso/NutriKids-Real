// ===== NUTRI KIDS - GERENCIAMENTO DE SESSÃO =====

/**
 * Verifica se a sessão do usuário está válida
 * @returns {Object|null} Retorna os dados do usuário se sessão válida, null caso contrário
 */
function verificarSessao() {
    try {
        const sessionData = localStorage.getItem('usuarioLogado');
        
        if (!sessionData) {
            console.log('Nenhuma sessão encontrada');
            return null;
        }

        const session = JSON.parse(sessionData);
        
        // Verificar se é o formato antigo (sem loginTime)
        if (!session.loginTime) {
            console.log('Sessão antiga detectada - convertendo para novo formato');
            // Converter formato antigo para novo
            const novaSession = {
                user: session,
                loginTime: new Date().getTime(),
                expiresIn: 24 * 60 * 60 * 1000
            };
            localStorage.setItem('usuarioLogado', JSON.stringify(novaSession));
            return session;
        }

        // Verificar se a sessão expirou
        const agora = new Date().getTime();
        const tempoDecorrido = agora - session.loginTime;
        
        if (tempoDecorrido > session.expiresIn) {
            console.log('Sessão expirada');
            localStorage.removeItem('usuarioLogado');
            return null;
        }

        console.log('Sessão válida');
        return session.user;
        
    } catch (error) {
        console.error('Erro ao verificar sessão:', error);
        localStorage.removeItem('usuarioLogado');
        return null;
    }
}

/**
 * Obtém o usuário logado, verificando a validade da sessão
 * @returns {Object|null} Dados do usuário ou null
 */
function getUsuarioLogado() {
    return verificarSessao();
}

/**
 * Atualiza os dados do usuário na sessão
 * @param {Object} userData - Novos dados do usuário
 */
function atualizarSessao(userData) {
    try {
        const sessionData = localStorage.getItem('usuarioLogado');
        
        if (!sessionData) {
            console.log('Nenhuma sessão para atualizar');
            return;
        }

        const session = JSON.parse(sessionData);
        
        // Atualizar dados do usuário mantendo loginTime e expiresIn
        session.user = { ...session.user, ...userData };
        
        localStorage.setItem('usuarioLogado', JSON.stringify(session));
        console.log('Sessão atualizada');
        
    } catch (error) {
        console.error('Erro ao atualizar sessão:', error);
    }
}

/**
 * Faz logout do usuário
 */
function logout() {
    localStorage.removeItem('usuarioLogado');
    console.log('Logout realizado');
    window.location.href = 'login.html';
}

/**
 * Verifica se usuário está logado e redireciona para login se não estiver
 * Use esta função em páginas que requerem autenticação
 */
function verificarAutenticacao() {
    const usuario = verificarSessao();
    
    if (!usuario) {
        alert('Sua sessão expirou. Por favor, faça login novamente.');
        window.location.href = 'login.html';
        return false;
    }
    
    return true;
}

/**
 * Exibe tempo restante da sessão (para debug)
 */
function getTempoRestanteSessao() {
    try {
        const sessionData = localStorage.getItem('usuarioLogado');
        
        if (!sessionData) {
            return 'Nenhuma sessão ativa';
        }

        const session = JSON.parse(sessionData);
        
        if (!session.loginTime) {
            return 'Sessão antiga (sem expiração)';
        }

        const agora = new Date().getTime();
        const tempoDecorrido = agora - session.loginTime;
        const tempoRestante = session.expiresIn - tempoDecorrido;
        
        if (tempoRestante <= 0) {
            return 'Sessão expirada';
        }
        
        const horas = Math.floor(tempoRestante / (1000 * 60 * 60));
        const minutos = Math.floor((tempoRestante % (1000 * 60 * 60)) / (1000 * 60));
        
        return `${horas}h ${minutos}min restantes`;
        
    } catch (error) {
        return 'Erro ao verificar sessão';
    }
}
