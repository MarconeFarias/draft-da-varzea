    import { Link, useNavigate } from 'react-router';
    import CustomButton from '../components/CustomButton';

    export default function Home() {
    const navigate = useNavigate();

    return (
        <main className="home-hero">
        <section className="hero-left">
            <h1>
            Seja você o próximo
            <br />
            convocado
            </h1>

            <CustomButton
            variant="primary"
            className="hero-cta-btn"
            style={{ width: '100%', maxWidth: '340px', padding: '1rem 2rem', fontSize: '0.85rem', marginBottom: '1.25rem' }}
            onClick={() => navigate('/vitrine')}
            >
            Bora pro campo!
            </CustomButton>

            <p className="hero-description">
            Uma vitrine feita para jogadores amadores e apaixonados por futebol.
            Aqui você encontra os principais talentos, conhece suas conquistas,
            jogos e desempenho.
            </p>

            <div className="hero-subcta">
            <strong>Quer mostrar seu futebol?</strong>
            <Link to="/cadastro">Faça parte do nosso catálogo de campeões.</Link>
            </div>
        </section>

        <section className="hero-right">
            {}
            <img
            src="/hero-jogador.png"
            alt="Jogador pixel art Draft da Várzea"
            onError={(e) => {
                e.target.src =
                'https://images.unsplash.com/photo-1579952363873-27f3bade9f55?auto=format&fit=crop&w=600&q=80';
            }}
            />
        </section>
        </main>
    );
    }