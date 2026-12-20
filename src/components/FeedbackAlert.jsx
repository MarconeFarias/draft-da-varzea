    export default function FeedbackAlert({ type = 'success', message, onClose }) {
    if (!message) return null;

    return (
        <div className={`alert alert-${type}`} role="alert">
        <span>{message}</span>
        {onClose && (
            <button
            onClick={onClose}
            style={{
                background: 'transparent',
                border: 'none',
                color: 'inherit',
                fontWeight: 'bold',
                cursor: 'pointer',
                marginLeft: '1rem',
            }}
            >
            ✕
            </button>
        )}
        </div>
    );
    }