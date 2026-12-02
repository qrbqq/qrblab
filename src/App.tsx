import {useEffect} from 'react';
import {Footer} from './components/Footer';
import {HomePage} from './pages/HomePage';

export default function App() {
  useEffect(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
    document.documentElement.classList.add('dark');
    document.documentElement.removeAttribute('data-theme');
    document.documentElement.style.colorScheme = 'dark';
    document.title = '0101';
  }, []);

  return (
    <div className="flex min-h-screen flex-col bg-[var(--bg-canvas)] text-[var(--text-primary)]">
      <main className="flex flex-1 flex-col">
        <HomePage />
      </main>
      <Footer />
    </div>
  );
}
