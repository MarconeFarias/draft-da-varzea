    import { useNavigate } from 'react-router';
    import CustomButton from './CustomButton';
    import Tooltip from './Tooltip';

    export default function PlayerCard({ jogador, isPreview = false }) {
    const navigate = useNavigate();

    const formatarNumero = (valor) => String(valor ?? 0).padStart(2, '0');

    return (
        <article className="pixel-shield-card">
        <span className="pixel-shield-position">{jogador.posicao}</span>

        <div className="pixel-shield-photo">
            <img
            src={jogador.foto}
            alt={jogador.nome}
            onError={(e) => {
                e.target.src =
                'https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=500&q=80';
            }}
            />
        </div>

        <h3 className="pixel-shield-name">{jogador.nome}</h3>
        <p className="pixel-shield-meta">
            {jogador.bairro} {jogador.idade} ANOS
        </p>

        <div className="pixel-shield-line" />

        <div className="pixel-shield-stats-box">
            <div>
            <div className="pixel-stat-val">{formatarNumero(jogador.jogos)}</div>
            <div className="pixel-stat-lbl">JOGOS</div>
            </div>
            <div>
            <div className="pixel-stat-val">{formatarNumero(jogador.gols)}</div>
            <div className="pixel-stat-lbl">GOLS</div>
            </div>
            <div>
            <Tooltip text="Passes decisivos para gol">
                <div className="pixel-stat-val">
                {formatarNumero(jogador.assistencias)}
                </div>
                <div className="pixel-stat-lbl">ASSISTÊNCIAS</div>
            </Tooltip>
            </div>
        </div>

        <CustomButton
        variant="primary"
        disabled={isPreview}
        style={{
        borderRadius: '999px',
        padding: '0.5rem 0.9rem',
        fontSize: '0.46rem',
        letterSpacing: '0.3px',
        textTransform: 'uppercase',
        }}
        onClick={() => {
            if (!isPreview) {
            navigate(`/jogador/${jogador.id}`);
            }
        }}
        >
        {isPreview ? 'Skin completa' : 'Conheça mais'}
        </CustomButton>

        </article>
    );
    }