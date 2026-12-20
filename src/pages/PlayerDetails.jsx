    import { useState } from 'react';
    import { useParams, useNavigate } from 'react-router';
    import CustomButton from '../components/CustomButton';
    import FeedbackAlert from '../components/FeedbackAlert';
    import Loader from '../components/Loader';
    import Tooltip from '../components/Tooltip';

    export default function PlayerDetails({ jogadores, carregando, onRemoverJogador }) {
    const { id } = useParams();
    const navigate = useNavigate();
    const [modalAberto, setModalAberto] = useState(false);
    const [convocado, setConvocado] = useState(false);
    const [modalExcluirAberto, setModalExcluirAberto] = useState(false);
    
    if (carregando) {
        return (
        <main className="container">
            <Loader text="Carregando skin do jogador..." />
        </main>
        );
    }

    const jogador = jogadores.find((item) => item.id === id);

    if (!jogador) {
        return (
        <main className="container">
            <FeedbackAlert
            type="error"
            message="Jogador não encontrado na base do Draft da Várzea."
            />
            <CustomButton variant="secondary" onClick={() => navigate('/vitrine')}>
            ← Voltar para a Vitrine
            </CustomButton>
        </main>
        );
    }

    const confirmarConvocacao = () => {
        setModalAberto(false);
        setConvocado(true);
    };

    const confirmarExclusao = () => {
        onRemoverJogador(jogador.id, jogador.nome);
        setModalExcluirAberto(false);
        navigate('/vitrine');
    };

    return (
        <main className="container">
        <div className="skin-top-bar">
        <div>
            <CustomButton variant="secondary" onClick={() => navigate(-1)}>
            Voltar
            </CustomButton>
        </div>
        <h1 className="skin-hero-name">{jogador.nome}</h1>
        </div>

        {convocado && (
            <FeedbackAlert
            type="success"
            message={`Convite enviado! ${jogador.nome} foi notificado para avaliação no seu time.`}
            onClose={() => setConvocado(false)}
            />
        )}

        <section className="skin-details-layout">
        {/* Coluna da Esquerda: Foto com OVR + Pixel Art correndo */}
        <div className="skin-details-left">
            <div className="skin-photo-frame">
            <img
                src={jogador.foto}
                alt={jogador.nome}
                onError={(e) => {
                e.target.src =
                    'https://www.image2url.com/r2/default/images/1797734882407-401599b9-c5fd-4abe-9452-b3f924c0d7f1.jpeg?auto=format&fit=crop&w=500&q=80';
                }}
            />
            <span className="skin-ovr-badge">OVR {jogador.overall}</span>
            </div>

            <img
            src="/jogador-correndo-bola.png"
            alt="Jogador pixel art correndo com a bola"
            className="skin-runner-art"
            />
        </div>

        {/* Coluna da Direita: Nome gigante, Quadro de Stats, Bio e Ações */}
        <div className="skin-details-right">

            <div className="skin-stats-board">
            <div className="skin-info-list">
                <p>
                Bairro / Região: <span>{jogador.bairro}</span>
                </p>
                <p>
                Posição Principal: <span>{jogador.posicao}</span>
                </p>
                <p>
                Idade: <span>{jogador.idade}</span>
                </p>
                <p>
                Pé Dominante: <span>{jogador.peDominante}</span>
                </p>
            </div>

            <hr className="skin-board-divider" />

            <div className="skin-numbers-grid">
                <p>
                Partidas Disputadas: <span>{jogador.jogos}</span>
                </p>
                <p>
                Gols Marcados: <span>{jogador.gols}</span>
                </p>
                <p>
                <Tooltip text="Passes decisivos que resultaram em gol">
                    Assistências ⓘ: <span>{jogador.assistencias}</span>
                </Tooltip>
                </p>
            </div>
            </div>

            <div className="skin-bio-section">
            <h2 className="skin-bio-title">Características e Estilo de Jogo</h2>
            <div className="skin-bio-box">
                <p>{jogador.resumo}</p>
            </div>
            <p className="skin-status-banner">
                {jogador.status || 'JOGADOR PRONTO PARA ATUAR EM CAMPO'}
            </p>
            </div>

            <div className="skin-actions">
            <CustomButton
                variant="primary"
                onClick={() => setModalAberto(true)}
                disabled={convocado}
            >
                {convocado ? '✓ Convite Enviado' : 'Convocar Jogador'}
            </CustomButton>

            <CustomButton
                variant="danger"
                onClick={() => setModalExcluirAberto(true)}
            >
                Excluir Skin
            </CustomButton>
            </div>
        </div>
        </section>

        {modalAberto && (
            <div className="modal-backdrop">
            <div className="modal-box">
                <h3 style={{ marginBottom: '0.75rem' }}>Confirmar Convocação</h3>
                <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
                Deseja enviar uma proposta de avaliação/jogo para{' '}
                <strong style={{ color: '#f8fafc' }}>{jogador.nome}</strong> (
                {jogador.posicao})?
                </p>
                <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <CustomButton variant="secondary" onClick={() => setModalAberto(false)}>
                    Cancelar
                </CustomButton>
                <CustomButton variant="primary" onClick={confirmarConvocacao}>
                    Confirmar Convite
                </CustomButton>
                </div>
            </div>
            </div>
        )}

        {modalExcluirAberto && (
        <div className="modal-backdrop">
            <div className="modal-box">
            <h3 style={{ marginBottom: '0.75rem' }}>Excluir Skin</h3>
            <p style={{ color: '#94a3b8', marginBottom: '1.5rem' }}>
                Tem certeza que deseja remover a skin de{' '}
                <strong style={{ color: '#f8fafc' }}>{jogador.nome}</strong> da vitrine?
                Essa ação não pode ser desfeita.
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
                <CustomButton variant="secondary" onClick={() => setModalExcluirAberto(false)}>
                Cancelar
                </CustomButton>
                <CustomButton variant="danger" onClick={confirmarExclusao}>
                Sim, Excluir
                </CustomButton>
            </div>
            </div>
        </div>
        )}

        </main>
    );
    }