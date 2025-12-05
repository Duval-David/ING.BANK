function TransactionHistory() {
  try {
    const transactionsByYear = {
      2020: [
        { date: '2020-11-10', desc: 'Virement entrant - Salaire', amount: 4500.00 },
        { date: '2020-09-15', desc: 'ING Assurance Habitation', amount: -245.50 },
        { date: '2020-06-12', desc: 'ING Assurance Auto', amount: -380.00 },
        { date: '2020-03-15', desc: 'ING Assurance Habitation', amount: -245.50 }
      ],
      2019: [
        { date: '2019-12-15', desc: 'ING Assurance Auto', amount: -380.00 },
        { date: '2019-10-10', desc: 'Virement entrant - Salaire', amount: 4500.00 },
        { date: '2019-08-20', desc: 'ING Assurance Vie', amount: -150.00 },
        { date: '2019-06-15', desc: 'ING Assurance Habitation', amount: -245.50 },
        { date: '2019-04-10', desc: 'Virement entrant - Salaire', amount: 4500.00 }
      ],
      2018: [
        { date: '2018-11-15', desc: 'ING Assurance Auto', amount: -380.00 },
        { date: '2018-09-10', desc: 'Virement entrant - Salaire', amount: 4200.00 },
        { date: '2018-07-15', desc: 'ING Assurance Habitation', amount: -245.50 },
        { date: '2018-05-20', desc: 'ING Assurance Vie', amount: -150.00 }
      ],
      2017: [
        { date: '2017-12-10', desc: 'Virement entrant - Salaire', amount: 4200.00 },
        { date: '2017-10-15', desc: 'ING Assurance Auto', amount: -350.00 },
        { date: '2017-08-15', desc: 'ING Assurance Habitation', amount: -230.00 },
        { date: '2017-06-10', desc: 'Virement entrant - Salaire', amount: 4000.00 }
      ],
      2016: [
        { date: '2016-11-15', desc: 'ING Assurance Auto', amount: -350.00 },
        { date: '2016-09-10', desc: 'Virement entrant - Salaire', amount: 4000.00 },
        { date: '2016-07-15', desc: 'ING Assurance Habitation', amount: -230.00 },
        { date: '2016-03-20', desc: 'ING Assurance Vie', amount: -140.00 }
      ],
      2015: [
        { date: '2015-12-10', desc: 'Virement entrant - Salaire', amount: 3800.00 },
        { date: '2015-10-15', desc: 'ING Assurance Auto', amount: -320.00 },
        { date: '2015-08-15', desc: 'ING Assurance Habitation', amount: -220.00 },
        { date: '2015-06-10', desc: 'Virement entrant - Salaire', amount: 3800.00 }
      ],
      2014: [
        { date: '2014-11-15', desc: 'ING Assurance Auto', amount: -320.00 },
        { date: '2014-09-10', desc: 'Virement entrant - Salaire', amount: 3600.00 },
        { date: '2014-07-15', desc: 'ING Assurance Habitation', amount: -220.00 },
        { date: '2014-04-20', desc: 'ING Assurance Vie', amount: -130.00 }
      ],
      2013: [
        { date: '2013-12-10', desc: 'Virement entrant - Salaire', amount: 3600.00 },
        { date: '2013-10-15', desc: 'ING Assurance Auto', amount: -300.00 },
        { date: '2013-08-15', desc: 'ING Assurance Habitation', amount: -210.00 },
        { date: '2013-06-10', desc: 'Virement entrant - Salaire', amount: 3400.00 }
      ],
      2012: [
        { date: '2012-11-15', desc: 'ING Assurance Auto', amount: -300.00 },
        { date: '2012-09-10', desc: 'Virement entrant - Salaire', amount: 3400.00 },
        { date: '2012-07-15', desc: 'ING Assurance Habitation', amount: -210.00 },
        { date: '2012-03-20', desc: 'ING Assurance Vie', amount: -120.00 }
      ],
      2011: [
        { date: '2011-12-10', desc: 'Virement entrant - Salaire', amount: 3200.00 },
        { date: '2011-10-15', desc: 'ING Assurance Auto', amount: -280.00 },
        { date: '2011-08-15', desc: 'ING Assurance Habitation', amount: -200.00 },
        { date: '2011-06-10', desc: 'Virement entrant - Salaire', amount: 3200.00 }
      ],
      2010: [
        { date: '2010-11-15', desc: 'ING Assurance Auto', amount: -280.00 },
        { date: '2010-09-10', desc: 'Virement entrant - Salaire', amount: 3000.00 },
        { date: '2010-07-15', desc: 'ING Assurance Habitation', amount: -200.00 },
        { date: '2010-05-10', desc: 'Virement entrant - Salaire', amount: 3000.00 }
      ]
    };

    return (
      <div className="bg-white rounded-lg shadow-md p-6" data-name="transaction-history" data-file="components/TransactionHistory.js">
        <h2 className="text-xl font-bold text-[var(--ing-dark)] mb-4">Historique des transactions</h2>
        
        <div className="space-y-6">
          {Object.keys(transactionsByYear).sort((a, b) => b - a).map(year => (
            <div key={year}>
              <h3 className="text-lg font-semibold text-[var(--ing-orange)] mb-3 border-b-2 border-[var(--ing-orange)] pb-2">
                {year}
              </h3>
              <div className="space-y-2">
                {transactionsByYear[year].map((t, i) => (
                  <div key={i} className="flex justify-between items-center py-2 border-b border-gray-100">
                    <div>
                      <p className="font-semibold text-[var(--ing-dark)]">{t.desc}</p>
                      <p className="text-sm text-[var(--ing-gray)]">{t.date}</p>
                    </div>
                    <p className={`font-bold ${t.amount > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {t.amount > 0 ? '+' : ''}{t.amount.toFixed(2)} €
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  } catch (error) {
    console.error('TransactionHistory error:', error);
    return null;
  }
}