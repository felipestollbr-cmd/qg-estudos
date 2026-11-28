import { createRoot } from 'react-dom/client';
import { useEffect, useState } from 'react';
import JoaoApp from '../components/joao/JoaoApp';
import JoaquimApp from '../components/joaquim/JoaquimApp';
import '../app/globals.css';

function Home() {
  return (
    <main className="center-screen home-bg">
      <div className="home-wrap">
        <h1 className="home-title">Quem vai estudar hoje?</h1>
        <div className="kid-buttons">
          <a href="#joao-marcelo" className="kid-btn kid-jm"><span className="kid-emoji">🚀</span><span className="kid-name">João Marcelo</span><span className="kid-grade">5º ano</span></a>
          <a href="#joaquim" className="kid-btn kid-jq"><span className="kid-emoji">🦖</span><span className="kid-name">Joaquim</span><span className="kid-grade">1º ano</span></a>
        </div>
        <p className="logout-link">Versão de demonstração (sem login)</p>
      </div>
    </main>
  );
}
function App() {
  const [r, setR] = useState(location.hash);
  useEffect(() => { const f = () => { setR(location.hash); window.scrollTo(0, 0); }; addEventListener('hashchange', f); return () => removeEventListener('hashchange', f); }, []);
  if (r === '#joao-marcelo') return <JoaoApp />;
  if (r === '#joaquim') return <JoaquimApp />;
  return <Home />;
}
createRoot(document.getElementById('root')).render(<App />);
