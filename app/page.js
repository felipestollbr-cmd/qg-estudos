import Link from 'next/link';

export default function Home() {
  return (
    <main className="center-screen home-bg">
      <div className="home-wrap">
        <h1 className="home-title">Quem vai estudar hoje?</h1>
        <div className="kid-buttons">
          <Link href="/joao-marcelo" className="kid-btn kid-jm">
            <span className="kid-emoji">🚀</span>
            <span className="kid-name">João Marcelo</span>
            <span className="kid-grade">5º ano</span>
          </Link>
          <Link href="/joaquim" className="kid-btn kid-jq">
            <span className="kid-emoji">🦖</span>
            <span className="kid-name">Joaquim</span>
            <span className="kid-grade">1º ano</span>
          </Link>
        </div>
        <a href="/api/logout" className="logout-link">Sair</a>
      </div>
    </main>
  );
}
