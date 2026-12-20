    import { useLocation, useNavigate } from 'react-router';
    import CustomButton from '../components/CustomButton';

    export default function NotFound() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <main className="not-found-page">
        <h1 className="not-found-code">404</h1>

        <h2 className="not-found-title">Bola Fora! Página não encontrada</h2>

        <div className="not-found-visual">
            <img
            src="/image-pixelart-juiz-cartao-vermelho.png"
            alt="Árbitro em pixel art aplicando cartão vermelho"
            className="not-found-referee"
            />

            <CustomButton
            variant="primary"
            className="not-found-cta"
            onClick={() => navigate('/vitrine')}
            >
            Voltar para a Vitrine
            </CustomButton>
        </div>

        <p className="not-found-path">
            O endereço <code>{location.pathname}</code> não existe no campo do Draft da Várzea.
        </p>
        </main>
    );
    }