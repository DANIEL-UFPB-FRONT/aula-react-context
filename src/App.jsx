import { useState } from 'react';
import GuideTutorialApp from './examples/GuideTutorialApp';
import RobustTutorialApp from './examples/RobustTutorialApp';
import './App.css';

function App() {
  const [view, setView] = useState('menu');

  if (view === 'guide') {
    return (
      <div>
        <TopNav onBack={() => setView('menu')} title="Modo Guia" />
        <GuideTutorialApp />
      </div>
    );
  }

  if (view === 'robust') {
    return (
      <div>
        <TopNav onBack={() => setView('menu')} title="Modo App Robusto" />
        <RobustTutorialApp />
      </div>
    );
  }

  return (
    <main className="home">
      <h1>Tutorial de useContext</h1>
      <p>Escolha como deseja conduzir a aula:</p>

      <div className="home-grid">
        <article className="home-card">
          <h2>Guia Didatico</h2>
          <p>
            Sequencia de exemplos curtos cobrindo useContext, pitfalls e
            troubleshooting.
          </p>
          <button type="button" onClick={() => setView('guide')}>
            Entrar no guia
          </button>
        </article>

        <article className="home-card">
          <h2>App Robusto</h2>
          <p>
            Exemplo com cara de produto, separando providers de tema e
            autenticacao.
          </p>
          <button type="button" onClick={() => setView('robust')}>
            Entrar no app robusto
          </button>
        </article>
      </div>
    </main>
  );
}

function TopNav({ onBack, title }) {
  return (
    <header className="top-nav">
      <button type="button" onClick={onBack}>
        Voltar ao menu
      </button>
      <strong>{title}</strong>
    </header>
  );
}

export default App;
