import { createContext, useState, useContext, useEffect } from 'react';
import { FaCheckCircle, FaInfoCircle, FaTimes } from 'react-icons/fa';

const ToastContext = createContext();

export const useToast = () => useContext(ToastContext);

export default function ToastProvider({ children }) {
    const [toasts, setToasts] = useState([]);

    // Add a new toast
    const addToast = (message, type = 'success') => {
        const id = Date.now();
        setToasts(prev => [...prev, { id, message, type }]);
    };

    // Remove a toast
    const removeToast = (id) => {
        setToasts(prev => prev.filter(t => t.id !== id));
    };

    return (
        <ToastContext.Provider value={{ addToast }}>
            {children}
            <div style={{
                position: 'fixed',
                bottom: '2rem',
                right: '2rem',
                zIndex: 9999,
                display: 'flex',
                flexDirection: 'column',
                gap: '1rem'
            }}>
                {toasts.map(toast => (
                    <ToastItem key={toast.id} toast={toast} onRemove={removeToast} />
                ))}
            </div>
        </ToastContext.Provider>
    );
}

function ToastItem({ toast, onRemove }) {
    useEffect(() => {
        const timer = setTimeout(() => {
            onRemove(toast.id);
        }, 3000);
        return () => clearTimeout(timer);
    }, [toast.id, onRemove]);

    const bgColors = {
        success: '#22c55e',
        info: '#3b82f6',
        error: '#ef4444'
    };

    return (
        <div style={{
            backgroundColor: bgColors[toast.type] || bgColors.success,
            color: 'white',
            padding: '1rem 1.5rem',
            borderRadius: '0.5rem',
            boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)',
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            minWidth: '300px',
            animation: 'slideIn 0.3s ease-out'
        }}>
            {toast.type === 'success' && <FaCheckCircle />}
            {toast.type === 'info' && <FaInfoCircle />}
            {toast.type === 'error' && <FaCheckCircle />} {/* Fallback icon */}

            <span style={{ flexGrow: 1, fontWeight: 500 }}>{toast.message}</span>

            <button onClick={() => onRemove(toast.id)} style={{ color: 'white', opacity: 0.8 }}>
                <FaTimes />
            </button>

            <style>{`
        @keyframes slideIn {
          from { transform: translateX(100%); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `}</style>
        </div>
    );
}
