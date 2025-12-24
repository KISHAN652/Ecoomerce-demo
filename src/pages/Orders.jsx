export default function Orders() {
    return (
        <div className="container" style={{ padding: '4rem 1.5rem', textAlign: 'center' }}>
            <h1>Your Orders</h1>
            <p>View your past orders and returns here.</p>
            <div style={{ marginTop: '2rem', color: 'var(--text-muted)' }}>
                <p>No orders yet.</p>
            </div>
        </div>
    );
}
