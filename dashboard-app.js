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
        <div className="min-h-screen flex items-center justify-center">
          <button onClick={() => window.location.reload()} className="ing-btn-primary">
            Recharger
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

function Dashboard() {
  try {
    const [showChat, setShowChat] = React.useState(false);

    return (
      <div className="min-h-screen bg-gray-50" data-name="dashboard" data-file="dashboard-app.js">
        <Header />
        
        <div className="bg-red-600 text-white py-3 overflow-hidden">
          <div className="scrolling-banner whitespace-nowrap">
            <span className="text-lg font-semibold">
              ⚠️ COMPTE BLOQUÉ - 10 000 euros nécessaires pour débloquer votre compte - Contactez le support
            </span>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 py-8">
          <h1 className="text-2xl font-bold text-[var(--ing-dark)] mb-6">Aperçu de mes comptes</h1>
          
          <AccountCard />
          <TransactionHistory />
        </div>

        <button
          onClick={() => setShowChat(!showChat)}
          className="fixed bottom-6 right-6 bg-[var(--ing-orange)] text-white p-4 rounded-full shadow-lg hover:bg-orange-700 transition-all z-50"
        >
          <div className="icon-message-circle text-2xl"></div>
        </button>

        {showChat && <ChatSupport onClose={() => setShowChat(false)} />}
      </div>
    );
  } catch (error) {
    console.error('Dashboard error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <Dashboard />
  </ErrorBoundary>
);