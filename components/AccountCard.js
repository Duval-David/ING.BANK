function AccountCard() {
  try {
    return (
      <div className="bg-white rounded-lg shadow-md p-6 mb-6" data-name="account-card" data-file="components/AccountCard.js">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h2 className="text-xl font-bold text-[var(--ing-dark)]">Compte Courant</h2>
            <p className="text-sm text-[var(--ing-gray)]">BE68 3630 1234 5678</p>
            <p className="text-sm text-[var(--ing-gray)] mt-1">Titulaire: David Jonas Duval</p>
          </div>
          <div className="bg-red-100 px-3 py-1 rounded">
            <span className="text-red-700 font-semibold text-sm">🔒 BLOQUÉ</span>
          </div>
        </div>

        <div className="border-t pt-4">
          <p className="text-sm text-[var(--ing-gray)] mb-2">Solde disponible</p>
          <p className="text-4xl font-bold text-[var(--ing-dark)]">2 500 000,00 €</p>
        </div>

        <div className="mt-6 bg-yellow-50 border-l-4 border-yellow-500 p-4">
          <div className="flex items-start">
            <div className="icon-alert-triangle text-yellow-600 text-xl mr-3 mt-1"></div>
            <div>
              <p className="font-semibold text-yellow-800">Compte bloqué</p>
              <p className="text-sm text-yellow-700 mt-1">
                Un paiement de 10 000 € est requis pour débloquer l'accès à vos fonds. 
                Veuillez contacter notre service client pour plus d'informations.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    console.error('AccountCard error:', error);
    return null;
  }
}