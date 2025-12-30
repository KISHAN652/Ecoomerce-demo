import { Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa';

export default function Account() {
    return (
        <div className="container" style={{ padding: '2rem 1.5rem' }}>
            <Link
                to="/"
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    marginBottom: '1rem',
                    color: 'var(--text-muted)',
                    textDecoration: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 500
                }}
            >
                <FaArrowLeft /> Back to Home
            </Link>
            <h1>Your Account</h1>
            <p>Manage your profile, payment methods, and addresses here.</p>
            <div style={{ marginTop: '2rem', padding: '2rem', border: '1px solid var(--border)', borderRadius: '1rem' }}>
                <h3>Login</h3>
                <p>This is a demo, so no real auth is implemented yet.</p>
            </div>
        </div>
    );
}
