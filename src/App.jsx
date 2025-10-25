import { createRoot } from 'react-dom/client';
import { useEffect } from 'react';
import Header from './components/Header.jsx';
import Main from './components/Main.jsx';
import Footer from './components/Footer.jsx';

function App() {
  useEffect(() => {
    const card = document.querySelector('.elements');
    card.parentElement.style.perspective = '1000px';
    const move = (e) => {
      const position = card.getBoundingClientRect();
      const x = -(e.clientY - (position.top + position.height / 2)) / 75;
      const y = (e.clientX - (position.left + position.width / 2)) / 75;
      card.style.transform = `rotateY(${y}deg) rotateX(${x}deg)`;
    };
    document.addEventListener('mousemove', move);
    return () => document.removeEventListener('mousemove', move);
  }, []);
  return (
    <div className="elements">
      <Header />
      <Main />
      <Footer />
    </div>
  );
}

createRoot(document.getElementById('root')).render(<App />);