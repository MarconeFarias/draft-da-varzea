import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Vitrine from './pages/Vitrine';
import PlayerDetails from './pages/PlayerDetails';
import RegisterPlayer from './pages/RegisterPlayer';
import NotFound from './pages/NotFound';
import dadosIniciais from './data/jogadores.json';

const STORAGE_KEY = 'draft_varzea_jogadores';

export default function App() {
  const [jogadores, setJogadores] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [mensagemGlobal, setMensagemGlobal] = useState('');

useEffect(() => {
  const timer = setTimeout(() => {
    const jogadoresSalvos = localStorage.getItem(STORAGE_KEY);

    if (jogadoresSalvos) {
      setJogadores(JSON.parse(jogadoresSalvos));
    } else {
      setJogadores(dadosIniciais);
    }

    setCarregando(false);
  }, 700);

  return () => clearTimeout(timer);
}, []);

const adicionarJogador = (novoJogador) => {
  setJogadores((prev) => {
    const listaAtualizada = [novoJogador, ...prev];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listaAtualizada));
    return listaAtualizada;
  });
  setMensagemGlobal(`Skin de ${novoJogador.nome} publicada com sucesso na vitrine!`);
};

const removerJogador = (id, nome) => {
  setJogadores((prev) => {
    const listaAtualizada = prev.filter((jogador) => jogador.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(listaAtualizada));
    return listaAtualizada;
  });
  setMensagemGlobal(`Skin de ${nome} removida da vitrine.`);
};

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/vitrine"
          element={
            <Vitrine
              jogadores={jogadores}
              carregando={carregando}
              mensagemGlobal={mensagemGlobal}
              limparMensagem={() => setMensagemGlobal('')}
            />
          }
        />
        <Route
          path="/jogador/:id"
          element={
            <PlayerDetails
              jogadores={jogadores}
              carregando={carregando}
              onRemoverJogador={removerJogador}
            />
          }
        />
        <Route
          path="/cadastro"
          element={<RegisterPlayer onAdicionarJogador={adicionarJogador} />}
        />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}