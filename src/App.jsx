import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import Modalidades from './components/Modalidades/Modalidades.jsx';
import Diferenciais from './components/Diferenciais/Diferenciais.jsx';
import CadastroForm from './components/Cadastro/CadastroForm.jsx';
import Footer from './components/Footer/Footer.jsx';
import './App.css';

function App() {
  return (
    <div className="app-container">
      <Header />

      <main className="app-main">
        <Hero />
        <Modalidades />
        <Diferenciais />
        <CadastroForm />
      </main>

      <Footer />
    </div>
  );
}

export default App;
