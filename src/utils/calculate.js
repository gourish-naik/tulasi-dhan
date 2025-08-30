export function calculateBalances(entries) {
    const income = entries
      .filter(e => e.type === 'income')
      .reduce((sum, e) => sum + e.amount, 0);
  
    const expense = entries
      .filter(e => e.type === 'expense')
      .reduce((sum, e) => sum + e.amount, 0);
  
    const balance = income - expense;
  
    return { income, expense, balance };
  }