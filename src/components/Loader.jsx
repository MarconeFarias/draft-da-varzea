    export default function Loader({ text = 'Carregando craques da várzea...' }) {
    return (
        <div className="loader-container">
        <div className="spinner"></div>
        <p>{text}</p>
        </div>
    );
    }