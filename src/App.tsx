import React, { useState } from 'react';

export default function App() {
  const [expenses, setExpenses] = useState([]);
  const [friends] = useState(['Alice', 'Bob', 'Charlie']);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [payer, setPayer] = useState('Alice');

  const addExpense = (e) => {
    e.preventDefault();
    if (!amount || !description) return;
    const newExpense = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      payer,
    };
    setExpenses([newExpense, ...expenses]);
    setAmount('');
    setDescription('');
  };

  const totalCost = expenses.reduce((sum, exp) => sum + exp.amount, 0);
  const share = friends.length > 0 ? totalCost / friends.length : 0;

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '500px', margin: 'auto' }}>
      <h1>TripSplit ✈️</h1>
      
      <form onSubmit={addExpense} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px' }}>
        <input 
          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
          placeholder="What was it for?" 
          value={description} 
          onChange={e => setDescription(e.target.value)} 
        />
        <input 
          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
          type="number" 
          placeholder="Amount" 
          value={amount} 
          onChange={e => setAmount(e.target.value)} 
        />
        <select 
          style={{ padding: '10px', borderRadius: '8px', border: '1px solid #ccc' }}
          value={payer} 
          onChange={e => setPayer(e.target.value)}
        >
          {friends.map(f => <option key={f} value={f}>{f}</option>)}
        </select>
        <button style={{ padding: '10px', background: '#0070f3', color: 'white', border: 'none', borderRadius: '8px' }}>
          Add Expense
        </button>
      </form>

      <div style={{ background: '#f0f0f0', padding: '15px', borderRadius: '12px' }}>
        <h3>Who owes who:</h3>
        {friends.map(name => {
          const paid = expenses.filter(e => e.payer === name).reduce((s, e) => s + e.amount, 0);
          const balance = paid - share;
          return (
            <div key={name} style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}>
              <span>{name}</span>
              <span style={{ color: balance >= 0 ? 'green' : 'red' }}>
                {balance >= 0 ? `Is owed $${balance.toFixed(2)}` : `Owes $${Math.abs(balance).toFixed(2)}`}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}