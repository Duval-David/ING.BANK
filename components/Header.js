function Header() {
  try {
    const handleLogout = () => {
      window.location.href = 'index.html';
    };

    return (
      <header className="bg-[var(--ing-orange)] py-4 px-6 shadow-md" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <img 
              src="https://app.trickle.so/storage/public/images/usr_18943369e8000001/e95224f9-c1c9-4f68-a3cd-dfb0a030818b.jpeg" 
              alt="ING Logo" 
              className="h-10"
            />
            <div className="text-white text-3xl font-bold">ING</div>
            <nav className="hidden md:flex space-x-6">
              <a href="#" className="text-white hover:text-gray-200">Comptes</a>
              <a href="#" className="text-white hover:text-gray-200">Paiements</a>
              <a href="#" className="text-white hover:text-gray-200">Cartes</a>
            </nav>
          </div>
          <button onClick={handleLogout} className="text-white hover:text-gray-200 flex items-center space-x-2">
            <div className="icon-log-out text-xl"></div>
            <span>Déconnexion</span>
          </button>
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header error:', error);
    return null;
  }
}