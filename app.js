class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Une erreur s'est produite</h1>
            <button onClick={() => window.location.reload()} className="ing-btn-primary">
              Recharger la page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  try {
    const [isLoggedIn, setIsLoggedIn] = React.useState(false);
    const [userCode, setUserCode] = React.useState('');
    const [password, setPassword] = React.useState('');
    const [error, setError] = React.useState('');
    const [language, setLanguage] = React.useState(localStorage.getItem('ing_language') || 'fr');

    const translations = {
      fr: {
        welcome: 'Bienvenue',
        loginSubtitle: 'Connectez-vous à votre banque en ligne',
        userId: 'Identifiant',
        password: 'Mot de passe',
        userIdPlaceholder: 'Entrez votre identifiant',
        passwordPlaceholder: 'Entrez votre mot de passe',
        loginButton: 'Se connecter',
        loginError: 'Identifiant ou mot de passe incorrect. Veuillez réessayer.',
        copyright: '© 2025 ING France. Tous droits réservés'
      },
      en: {
        welcome: 'Welcome',
        loginSubtitle: 'Log in to your online bank',
        userId: 'User ID',
        password: 'Password',
        userIdPlaceholder: 'Enter your user ID',
        passwordPlaceholder: 'Enter your password',
        loginButton: 'Log in',
        loginError: 'Incorrect user ID or password. Please try again.',
        copyright: '© 2025 ING France. All rights reserved'
      },
      nl: {
        welcome: 'Welkom',
        loginSubtitle: 'Log in op uw online bank',
        userId: 'Gebruikers-ID',
        password: 'Wachtwoord',
        userIdPlaceholder: 'Voer uw gebruikers-ID in',
        passwordPlaceholder: 'Voer uw wachtwoord in',
        loginButton: 'Inloggen',
        loginError: 'Onjuiste gebruikers-ID of wachtwoord. Probeer het opnieuw.',
        copyright: '© 2025 ING Frankrijk. Alle rechten voorbehouden'
      },
      de: {
        welcome: 'Willkommen',
        loginSubtitle: 'Melden Sie sich bei Ihrer Online-Bank an',
        userId: 'Benutzer-ID',
        password: 'Passwort',
        userIdPlaceholder: 'Geben Sie Ihre Benutzer-ID ein',
        passwordPlaceholder: 'Geben Sie Ihr Passwort ein',
        loginButton: 'Anmelden',
        loginError: 'Falsche Benutzer-ID oder Passwort. Bitte versuchen Sie es erneut.',
        copyright: '© 2025 ING Frankreich. Alle Rechte vorbehalten'
      }
    };

    const t = translations[language];

    const changeLanguage = (lang) => {
      setLanguage(lang);
      localStorage.setItem('ing_language', lang);
    };

    const handleLogin = (e) => {
      e.preventDefault();
      setError('');
      
      if (userCode.trim() === 'Duval.David' && password === '22Pass@25!P33') {
        setIsLoggedIn(true);
        window.location.href = 'dashboard.html';
      } else {
        setError(t.loginError);
      }
    };

    return (
      <div className="min-h-screen bg-white" data-name="app" data-file="app.js">
        <header className="bg-[var(--ing-orange)] py-4 px-6 relative">
          <div className="max-w-7xl mx-auto flex items-center">
            <img 
              src="https://app.trickle.so/storage/public/images/usr_18943369e8000001/e95224f9-c1c9-4f68-a3cd-dfb0a030818b.jpeg" 
              alt="ING Logo" 
              className="h-10 mr-3"
            />
            <div className="text-white text-3xl font-bold">ING</div>
          </div>
          
          <div className="absolute top-4 right-6 flex space-x-2">
            {['fr', 'en', 'nl', 'de'].map(lang => (
              <button
                key={lang}
                onClick={() => changeLanguage(lang)}
                className={`px-3 py-1 rounded text-sm font-semibold transition-colors ${
                  language === lang 
                    ? 'bg-white text-[var(--ing-orange)]' 
                    : 'text-white hover:bg-orange-700'
                }`}
              >
                {lang.toUpperCase()}
              </button>
            ))}
          </div>
        </header>

        <div className="max-w-md mx-auto mt-12 px-6">
          <h1 className="text-3xl font-bold text-[var(--ing-dark)] mb-2">{t.welcome}</h1>
          <p className="text-[var(--ing-gray)] mb-8">{t.loginSubtitle}</p>

          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-[var(--ing-dark)] mb-2">
                {t.userId}
              </label>
              <input
                type="text"
                value={userCode}
                onChange={(e) => setUserCode(e.target.value)}
                className="ing-input"
                placeholder={t.userIdPlaceholder}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[var(--ing-dark)] mb-2">
                {t.password}
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="ing-input"
                placeholder={t.passwordPlaceholder}
              />
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <button type="submit" className="ing-btn-primary w-full">
              {t.loginButton}
            </button>
          </form>
        </div>

        <footer className="mt-16 py-8 border-t">
          <div className="max-w-7xl mx-auto px-6 text-center text-sm text-[var(--ing-gray)]">
            {t.copyright}
          </div>
        </footer>
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);