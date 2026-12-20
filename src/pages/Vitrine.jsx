    import { useState } from 'react';
    import SearchBar from '../components/SearchBar';
    import PlayerCard from '../components/PlayerCard';
    import FeedbackAlert from '../components/FeedbackAlert';
    import Loader from '../components/Loader';

    export default function Vitrine({
    jogadores,
    carregando,
    mensagemGlobal,
    limparMensagem,
    }) {
    const [busca, setBusca] = useState('');
    const [posicao, setPosicao] = useState('Todas');

    const jogadoresFiltrados = jogadores.filter((jogador) => {
        const termo = busca.toLowerCase();
        const bateTexto =
        jogador.nome.toLowerCase().includes(termo) ||
        jogador.bairro.toLowerCase().includes(termo);
        const batePosicao = posicao === 'Todas' || jogador.posicao === posicao;
        return bateTexto && batePosicao;
    });

    const limparFiltros = () => {
        setBusca('');
        setPosicao('Todas');
    };

    return (
        <main className="container">
        <div className="vitrine-header">
            <h1 className="vitrine-title">A VITRINE DOS MELHORES</h1>

            <SearchBar
            busca={busca}
            setBusca={setBusca}
            posicao={posicao}
            setPosicao={setPosicao}
            onLimpar={limparFiltros}
            />
        </div>

        <FeedbackAlert
            type="success"
            message={mensagemGlobal}
            onClose={limparMensagem}
        />

        {carregando ? (
            <Loader text="Carregando elenco da várzea..." />
        ) : jogadoresFiltrados.length === 0 ? (
            <FeedbackAlert
            type="warning"
            message="Nenhum jogador encontrado com os filtros selecionados."
            />
        ) : (
            <section className="players-grid">
            {jogadoresFiltrados.map((jogador) => (
                <PlayerCard key={jogador.id} jogador={jogador} />
            ))}
            </section>
        )}
        </main>
    );
    }