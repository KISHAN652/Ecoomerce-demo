export default function Account() {
    return (
        <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
            <h1>Your Account</h1>
            <p>Manage your profile, payment methods, and addresses here.</p>
            <div style={{ marginTop: '2rem', padding: '2rem', border: '1px solid var(--border)', borderRadius: '1rem' }}>
                <h3>Login</h3>
                <p>This is a demo, so no real auth is implemented yet.</p>
            </div>
        </div>
    );
}
