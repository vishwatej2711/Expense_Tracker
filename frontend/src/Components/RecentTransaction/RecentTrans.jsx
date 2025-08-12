import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import { useGlobalContext } from '../../context/globalContext';
import { InnerLayout } from '../../styles/Layouts';

const RecentTransactions = () => {
  const { getIncomes, getExpenses, incomes, expenses } = useGlobalContext();
  const [recentTransactions, setRecentTransactions] = useState([]);

  useEffect(() => {
    getIncomes();
    getExpenses();
  }, []);

  useEffect(() => {
    // Merge incomes and expenses
    const combined = [
      ...incomes.map(item => ({ ...item, kind: 'income' })),
      ...expenses.map(item => ({ ...item, kind: 'expense' }))
    ];

    // Sort by date descending
    const sorted = combined.sort((a, b) => new Date(b.date) - new Date(a.date));

    // Take the most recent 5
    setRecentTransactions(sorted.slice(0, 5));
  }, [incomes, expenses]);

  return (
    <TransactionsStyled>
      <InnerLayout>
        <h2>Recent Transactions</h2>
        <div className="transactions">
          {recentTransactions.map(tx => (
            <div className={`transaction ${tx.kind}`} key={tx._id}>
              <div className="left">
                <h4>{tx.title}</h4>
                <p>{tx.category} • {new Date(tx.date).toLocaleDateString()}</p>
              </div>
              <div className="right">
                <span className="amount">₹{tx.amount}</span>
                <span className="tag">{tx.kind === 'income' ? 'Income' : 'Expense'}</span>
              </div>
            </div>
          ))}
        </div>
      </InnerLayout>
    </TransactionsStyled>
  );
};

const TransactionsStyled = styled.div`
  h2 {
    margin-bottom: 1rem;
    font-size: 2rem;
    text-align: center;
  }

  .transactions {
    display: flex;
    flex-direction: column;
    gap: 1rem;
  }

  .transaction {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background: #fff;
    border-left: 5px solid;
    padding: 1rem;
    border-radius: 12px;
    box-shadow: 0 2px 5px rgba(0,0,0,0.05);

    &.income {
      border-color: var(--color-green);
    }

    &.expense {
      border-color: var(--color-red);
    }

    .left {
      h4 {
        margin: 0;
      }

      p {
        margin: 0;
        font-size: 0.9rem;
        color: gray;
      }
    }

    .right {
      display: flex;
      flex-direction: column;
      align-items: flex-end;

      .amount {
        font-weight: bold;
        font-size: 1.1rem;
      }

      .tag {
        font-size: 0.8rem;
        background: #eee;
        padding: 2px 6px;
        border-radius: 6px;
        margin-top: 4px;
        text-transform: capitalize;
      }
    }
  }
`;

export default RecentTransactions;
