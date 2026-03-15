import { useState } from 'react';
import { AuthProvider, useAuth } from '../providers/AuthProvider';
import { ThemeProvider, useTheme } from '../providers/ThemeProvider';

function RobustTutorialApp() {
  return (
    // Estrutura didatica: providers independentes e em camadas.
    <ThemeProvider>
      <AuthProvider>
        <RobustShell />
      </AuthProvider>
    </ThemeProvider>
  );
}

function RobustShell() {
  const { theme, toggleTheme } = useTheme();

  return (
    <main className={`robust-app robust-${theme}`}>
      <header className="robust-header">
        <div>
          <h1>App de Exemplo (Providers Separados)</h1>
          <p>
            Tema e autenticacao estao desacoplados em providers diferentes.
          </p>
        </div>
        <button type="button" onClick={toggleTheme}>
          Alternar tema ({theme})
        </button>
      </header>

      <section className="robust-grid">
        <AuthPanel />
        <DashboardPanel />
      </section>

      <section className="card">
        <h3>Ponto de aula</h3>
        <p>
          O componente acima usa <code>useTheme</code> sem conhecer detalhes de
          autenticacao. Em paralelo, os componentes de login usam <code>useAuth</code>{' '}
          sem depender de tema.
        </p>
      </section>
    </main>
  );
}

function AuthPanel() {
  const { user, isAuthenticated, login, logout } = useAuth();
  const [email, setEmail] = useState('aluno@exemplo.dev');

  return (
    <section className="card">
      <h2>Autenticacao</h2>
      {isAuthenticated ? (
        <>
          <p>
            Logado como <strong>{user.name}</strong> ({user.email})
          </p>
          <button type="button" onClick={logout}>
            Sair
          </button>
        </>
      ) : (
        <>
          <label htmlFor="email-input">Email</label>
          <input
            id="email-input"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className="robust-input"
          />
          <button type="button" onClick={() => login(email)}>
            Entrar
          </button>
        </>
      )}
    </section>
  );
}

function DashboardPanel() {
  const { isAuthenticated, user } = useAuth();
  const { theme } = useTheme();

  return (
    <section className="card">
      <h2>Dashboard</h2>
      <p>
        Tema atual da interface: <strong>{theme}</strong>
      </p>
      <ul>
        <li>Status de auth: {isAuthenticated ? 'autenticado' : 'anonimo'}</li>
        <li>
          Recurso liberado: {isAuthenticated ? 'Painel completo' : 'Modo visitante'}
        </li>
        <li>Usuario atual: {user ? user.name : 'nenhum'}</li>
      </ul>
    </section>
  );
}

export default RobustTutorialApp;
