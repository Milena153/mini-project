import React, { useState } from 'react';
import './App.css';

function App() {
  const [isSignIn, setIsOut] = useState(false);

  const login = () => setIsOut(true);
  const logout = () => setIsOut(false);

  return (
    <div className="site">
      <header className="header">
        <h1 className="header__logo">MySite</h1>

        {isSignIn && (
          <nav>
            <a href="#post">Post</a>
            <button onClick={logout} className="header__logout-btn">
              Выйти
            </button>
          </nav>
        )}
      </header>

      <main className="content">
        {!isSignIn ? (
          <div className="content__auth">
            <h2>Войти</h2>
            <button onClick={login} className="content__btn">
              Авторизация
            </button>
          </div>
        ) : (
          <div className="home">
            <h2>Главная страница</h2>
            <a href="#post" className="link">Перейти на Post</a>
          </div>
        )}
        {isSignIn}
      </main>
        <p>сайт еще в разработке...</p>
    </div>
  );
}
export default App;