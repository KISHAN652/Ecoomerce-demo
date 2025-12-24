import { useParams, Link } from 'react-router-dom';
import { FaInfoCircle } from 'react-icons/fa';

export default function InfoPage() {
    const { topic } = useParams();

    // Format the slug into a readable title (e.g., 'about-us' -> 'About Us')
    const title = topic
        ? topic.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')
        : 'Information';

    return (
        <div className="container" style={{ padding: '4rem 1.5rem', maxWidth: '800px' }}>
            <div style={{
                backgroundColor: 'var(--surface)',
                padding: '3rem',
                borderRadius: '1rem',
                border: '1px solid var(--border)',
                textAlign: 'center'
            }}>
                <FaInfoCircle size={48} style={{ color: 'var(--primary)', marginBottom: '1.5rem' }} />
                <h1 className="title" style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{title}</h1>
                <p style={{ fontSize: '1.125rem', lineHeight: 1.7, color: 'var(--text-muted)', marginBottom: '2rem' }}>
                    This page contains information regarding <strong>{title}</strong>.
                    <br />
                    We are currently updating our policy and information pages to better serve you.
                </p>
                <div style={{ padding: '1.5rem', backgroundColor: 'var(--background)', borderRadius: '0.5rem', marginBottom: '2rem' }}>
                    <p>For urgent inquiries, please contact our Customer Service.</p>
                </div>
                <Link to="/" className="btn btn-primary">Continue Shopping</Link>
            </div>
        </div>
    );
}
