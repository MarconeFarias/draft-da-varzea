    import { Link, useLocation, useNavigate } from 'react-router';
    import CustomButton from './CustomButton';

    export default function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();

    return (
        <header className="navbar">
        <div className="navbar-content">
            <Link to="/" className="brand-logo-link">
            <img
                src="/logo-draft.png"
                alt="Draft da Várzea"
                className="brand-logo-img"
            />
            </Link>

            <nav className="nav-links">
            <Link
                to="/"
                className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
                Home
            </Link>
            <Link
                to="/vitrine"
                className={`nav-link ${location.pathname === '/vitrine' ? 'active' : ''}`}
            >
                Vitrine
            </Link>
            <Link
                to="/cadastro"
                className={`nav-link ${location.pathname === '/cadastro' ? 'active' : ''}`}
            >
                Minha Skin
            </Link>
            </nav>

            <CustomButton variant="primary" onClick={() => navigate('/vitrine')}>
            VEM PRO FUTE!
            </CustomButton>

            
        </div>
        </header>
    );
    }