import React, { useState, useMemo } from 'react';
import bg from './img/bg.png';
import { MainLayout } from './styles/Layouts';
import Orb from './Components/Orb/Orb';
import Navigation from './Components/Navigation/Navigation';
import Dashboard from './Components/Dashboard/Dashboard';
import Income from './Components/Income/Income';
import Expenses from './Components/Expenses/Expenses';
import { useGlobalContext } from './context/globalContext';
import { Routes, Route, Navigate } from 'react-router-dom';
import Login from './Pages/Login';
import Register from './Pages/Register';
import Home from './Pages/Home';
import GlobalStyles from './GlobalStyles';
import RecentTransactions from './Components/RecentTransaction/RecentTrans';

function App() {
  const [active, setActive] = useState(1);
  const global = useGlobalContext();
  const isAuthenticated = localStorage.getItem('token');

  const displayData = () => {
    switch (active) {
      case 1:
        return <Dashboard />;
      case 2:
        return <RecentTransactions />;
      case 3:
        return <Income />;
      case 4:
        return <Expenses />;
      default:
        return <Dashboard />;
    }
  };

  const orbMemo = useMemo(() => <Orb />, []);

  return (
    <>
      <GlobalStyles />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        <Route
          path="/dashboard"
          element={
            isAuthenticated ? (
              <div
                className="min-h-screen flex flex-col bg-cover bg-center bg-no-repeat relative"
                style={{ backgroundImage: `url(${bg})` }}
              >
                {orbMemo}
                <MainLayout>
                  <Navigation active={active} setActive={setActive} />
                  <main className="flex-1 bg-white/80 border-4 border-white backdrop-blur-md rounded-3xl overflow-x-hidden scrollbar-hide p-4">
                    {displayData()}
                  </main>
                </MainLayout>
              </div>
            ) : (
              <Navigate to="/login" />
            )
          }
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}

export default App;
