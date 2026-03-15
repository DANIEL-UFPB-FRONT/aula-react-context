import {
  createContext,
  memo,
  useCallback,
  useContext,
  useMemo,
  useRef,
  useState,
} from 'react';

// Default value para mostrar fallback quando NAO existe provider acima.
const ThemeContext = createContext('light');

// Contexto de objeto (estado + funcao de atualizacao).
const CurrentUserContext = createContext(null);

// Contexto para exemplo de otimizacao de re-render.
const AuthContext = createContext(null);

function GuideTutorialApp() {
  return (
    <main className="page">
      <h1>Guia de Aula: useContext</h1>
      <p className="intro">
        Exemplos pequenos cobrindo uso basico, atualizacao de dados, multiplos
        contextos, fallback, override, performance e problemas comuns.
      </p>

      <PassingDataDeeplySection />
      <UpdatingPrimitiveSection />
      <UpdatingObjectSection />
      <MultipleContextsSection />
      <ExtractedProvidersSection />
      <FallbackDefaultSection />
      <OverrideSection />
      <SameComponentPitfallSection />
      <MemoAndContextSection />
      <OptimizationSection />
      <TroubleshootingSection />
    </main>
  );
}

function PassingDataDeeplySection() {
  return (
    <section className="card">
      <h2>1) Passando dados profundamente na arvore</h2>
      <ThemeContext.Provider value="dark">
        <Container>
          <InnerLayer>
            <ThemeBadge label="Botao profundo" />
          </InnerLayer>
        </Container>
      </ThemeContext.Provider>
    </section>
  );
}

function Container({ children }) {
  return <div className="box">Container (nao usa contexto): {children}</div>;
}

function InnerLayer({ children }) {
  return <div className="box">InnerLayer (nao usa contexto): {children}</div>;
}

function ThemeBadge({ label }) {
  // useContext deve ser chamado no topo do componente.
  const theme = useContext(ThemeContext);

  return (
    <span className={`badge theme-${theme}`}>
      {label} - tema atual: {theme}
    </span>
  );
}

function UpdatingPrimitiveSection() {
  const [theme, setTheme] = useState('light');

  return (
    <section className="card">
      <h2>2) Atualizando valor primitivo via contexto</h2>
      <ThemeContext.Provider value={theme}>
        <ThemeBadge label="Leitor de tema" />
      </ThemeContext.Provider>

      <button
        type="button"
        onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      >
        Alternar tema ({theme})
      </button>

      <p className="hint">
        Ao mudar o valor do provider, os componentes que usam esse contexto
        re-renderizam automaticamente.
      </p>
    </section>
  );
}

function UpdatingObjectSection() {
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <section className="card">
      <h2>3) Atualizando objeto via contexto</h2>
      <CurrentUserContext.Provider value={{ currentUser, setCurrentUser }}>
        <LoginPanel />
      </CurrentUserContext.Provider>
    </section>
  );
}

function LoginPanel() {
  const context = useContext(CurrentUserContext);

  if (context.currentUser) {
    return <p>Usuario logado: {context.currentUser.name}</p>;
  }

  return (
    <button
      type="button"
      onClick={() => context.setCurrentUser({ name: 'Ada Lovelace' })}
    >
      Fazer login como Ada Lovelace
    </button>
  );
}

function MultipleContextsSection() {
  const [theme, setTheme] = useState('light');
  const [currentUser, setCurrentUser] = useState(null);

  return (
    <section className="card">
      <h2>4) Multiplos contextos ao mesmo tempo</h2>
      <ThemeContext.Provider value={theme}>
        <CurrentUserContext.Provider value={{ currentUser, setCurrentUser }}>
          <ThemeAndUserPanel />
        </CurrentUserContext.Provider>
      </ThemeContext.Provider>

      <div className="row">
        <button
          type="button"
          onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
        >
          Trocar tema
        </button>
        <button
          type="button"
          onClick={() =>
            setCurrentUser((prev) =>
              prev ? null : { name: 'Grace Hopper', role: 'Admin' }
            )
          }
        >
          {currentUser ? 'Logout' : 'Login'}
        </button>
      </div>
    </section>
  );
}

function ThemeAndUserPanel() {
  const theme = useContext(ThemeContext);
  const { currentUser } = useContext(CurrentUserContext);

  return (
    <p>
      Tema: <strong>{theme}</strong> | Usuario:{' '}
      <strong>{currentUser ? currentUser.name : 'nao autenticado'}</strong>
    </p>
  );
}

function ExtractedProvidersSection() {
  const [theme, setTheme] = useState('light');

  return (
    <section className="card">
      <h2>5) Extraindo providers para um componente</h2>
      <AppProviders theme={theme}>
        <ExtractedProvidersConsumer />
      </AppProviders>
      <button
        type="button"
        onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      >
        Alternar tema do AppProviders
      </button>
    </section>
  );
}

function AppProviders({ theme, children }) {
  const [currentUser, setCurrentUser] = useState({ name: 'Linus Torvalds' });

  return (
    <ThemeContext.Provider value={theme}>
      <CurrentUserContext.Provider value={{ currentUser, setCurrentUser }}>
        {children}
      </CurrentUserContext.Provider>
    </ThemeContext.Provider>
  );
}

function ExtractedProvidersConsumer() {
  const theme = useContext(ThemeContext);
  const { currentUser } = useContext(CurrentUserContext);

  return (
    <p>
      Consumidor dentro de providers extraidos: tema <strong>{theme}</strong>,
      usuario <strong>{currentUser.name}</strong>.
    </p>
  );
}

function FallbackDefaultSection() {
  const [theme, setTheme] = useState('dark');

  return (
    <section className="card">
      <h2>6) Fallback default quando nao existe provider acima</h2>

      <ThemeContext.Provider value={theme}>
        <ThemeBadge label="Dentro do provider" />
      </ThemeContext.Provider>

      <ThemeBadge label="Fora do provider (usa default da createContext)" />

      <button
        type="button"
        onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      >
        Alternar provider interno ({theme})
      </button>
    </section>
  );
}

function OverrideSection() {
  return (
    <section className="card">
      <h2>7) Override de contexto em parte da arvore</h2>
      <ThemeContext.Provider value="dark">
        <ThemeBadge label="Botao externo" />

        <ThemeContext.Provider value="light">
          <ThemeBadge label="Botao no rodape (tema sobrescrito)" />
        </ThemeContext.Provider>
      </ThemeContext.Provider>
    </section>
  );
}

function SameComponentPitfallSection() {
  return (
    <section className="card">
      <h2>8) Pitfall: provider no mesmo componente nao afeta este useContext</h2>
      <SameComponentPitfall />
      <p className="hint">
        O useContext busca provider acima na arvore. O provider retornado no
        mesmo componente so afeta os filhos, nao a leitura ja feita acima.
      </p>
    </section>
  );
}

function SameComponentPitfall() {
  const theme = useContext(ThemeContext);

  return (
    <ThemeContext.Provider value="dark">
      <p>Leitura no mesmo componente: {theme}</p>
      <ThemeBadge label="Leitura no filho" />
    </ThemeContext.Provider>
  );
}

function MemoAndContextSection() {
  const [theme, setTheme] = useState('light');

  return (
    <section className="card">
      <h2>9) memo NAO impede novo valor de contexto</h2>
      <ThemeContext.Provider value={theme}>
        <MemoizedThemeReader />
      </ThemeContext.Provider>
      <button
        type="button"
        onClick={() => setTheme((prev) => (prev === 'light' ? 'dark' : 'light'))}
      >
        Trocar tema ({theme})
      </button>
    </section>
  );
}

const MemoizedThemeReader = memo(function MemoizedThemeReader() {
  const theme = useContext(ThemeContext);
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <p>
      Componente memoizado lendo contexto: tema <strong>{theme}</strong> | renders{' '}
      <strong>{renderCount.current}</strong>
    </p>
  );
});

function OptimizationSection() {
  return (
    <section className="card">
      <h2>10) Otimizando objeto/funcao no value com useMemo/useCallback</h2>
      <div className="row two-columns">
        <UnoptimizedAuthDemo />
        <OptimizedAuthDemo />
      </div>
    </section>
  );
}

function UnoptimizedAuthDemo() {
  const [currentUser, setCurrentUser] = useState({ name: 'Sem otimizar' });
  const [routeTick, setRouteTick] = useState(0);

  function login(name) {
    setCurrentUser({ name });
  }

  // Problema comum: novo objeto e nova funcao em todo render.
  // Isso altera o value por referencia e dispara render em consumidores do contexto.
  const value = { currentUser, login };

  return (
    <div className="box">
      <h3>Sem otimizar</h3>
      <AuthContext.Provider value={value}>
        <AuthConsumer label="Consumidor" />
      </AuthContext.Provider>
      <button type="button" onClick={() => setRouteTick((n) => n + 1)}>
        Simular render de rota ({routeTick})
      </button>
    </div>
  );
}

function OptimizedAuthDemo() {
  const [currentUser, setCurrentUser] = useState({ name: 'Com otimizar' });
  const [routeTick, setRouteTick] = useState(0);

  const login = useCallback((name) => {
    setCurrentUser({ name });
  }, []);

  // Solucao: memoizar funcao e objeto para manter referencia estavel.
  const value = useMemo(() => ({ currentUser, login }), [currentUser, login]);

  return (
    <div className="box">
      <h3>Com useMemo/useCallback</h3>
      <AuthContext.Provider value={value}>
        <AuthConsumer label="Consumidor" />
      </AuthContext.Provider>
      <button type="button" onClick={() => setRouteTick((n) => n + 1)}>
        Simular render de rota ({routeTick})
      </button>
    </div>
  );
}

const AuthConsumer = memo(function AuthConsumer({ label }) {
  const { currentUser } = useContext(AuthContext);
  const renderCount = useRef(0);
  renderCount.current += 1;

  return (
    <p>
      {label}: {currentUser.name} | renders {renderCount.current}
    </p>
  );
});

function TroubleshootingSection() {
  return (
    <section className="card">
      <h2>11) Troubleshooting e problemas comuns</h2>
      <ul>
        <li>
          Se receber valor inesperado, confirme se o provider esta acima do
          componente consumidor.
        </li>
        <li>
          Se receber <code>undefined</code>, revise se o provider recebeu a prop
          <code>value</code> corretamente.
        </li>
        <li>
          Em monorepo/symlink, provider e consumer precisam importar exatamente
          o mesmo objeto de contexto (<code>===</code>).
        </li>
      </ul>

      <pre className="code-block">
{`// EXEMPLO COMUM 1: provider sem value (vira value={undefined})
// <ThemeContext.Provider>
//   <ThemeBadge label="Nao funciona como esperado" />
// </ThemeContext.Provider>

// EXEMPLO COMUM 2: prop errada (theme em vez de value)
// <ThemeContext.Provider theme="dark">
//   <ThemeBadge label="Nao funciona como esperado" />
// </ThemeContext.Provider>

// EXEMPLO COMUM 3: objetos de contexto diferentes (build/symlink)
// window.ContextA = ThemeContextImportadoNoProvider;
// window.ContextB = ThemeContextImportadoNoConsumer;
// console.log(window.ContextA === window.ContextB); // precisa ser true`}
      </pre>
    </section>
  );
}

export default GuideTutorialApp;
