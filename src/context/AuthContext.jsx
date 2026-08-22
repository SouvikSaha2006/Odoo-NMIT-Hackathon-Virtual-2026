import { createContext, useContext, useState, useEffect } from 'react';
import api from '../services/api';

const AuthContext = createContext(null);

export const DEMO_PROFILES = [
    {
        id: 'EMP-101',
        name: 'Shriya M',
        email: 'shriya@dayflow.com',
        role: 'EMPLOYEE',
        roleLabel: 'Frontend Engineer',
        badge: 'Medical Leave Demo',
        description: 'Auto-Approve AI Triage Demo',
        avatar: 'SM',
        color: '#6366f1'
    },
    {
        id: 'EMP-102',
        name: 'Rohit Roy',
        email: 'rohit@dayflow.com',
        role: 'EMPLOYEE',
        roleLabel: 'Backend Tech Lead',
        badge: 'High Burnout Alert (>0.80)',
        description: '7-Day Sustained Overtime Anomaly Demo',
        avatar: 'RR',
        color: '#f59e0b'
    },
    {
        id: 'ADM-001',
        name: 'Souvik Saha',
        email: 'souvik@dayflow.com',
        role: 'HR_ADMIN',
        roleLabel: 'Head of Human Resources',
        badge: 'HR Admin Portal',
        description: 'AI Leave Approvals & Burnout Radar Hub',
        avatar: 'SS',
        color: '#10b981'
    }
];

export function AuthProvider({ children }) {
    const [user, setUser] = useState(() => {
        const stored = localStorage.getItem('dayflow_user');
        return stored ? JSON.parse(stored) : null;
    });
    const [token, setToken] = useState(() => localStorage.getItem('dayflow_token') || null);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (token && !user) {
            api.getMe()
                .then(userData => {
                    setUser(userData);
                    localStorage.setItem('dayflow_user', JSON.stringify(userData));
                })
                .catch(() => {
                    logout();
                });
        }
    }, [token]);

    const login = async (email, password) => {
        setLoading(true);
        try {
            const data = await api.signin({ email, password });
            localStorage.setItem('dayflow_token', data.token);
            localStorage.setItem('dayflow_user', JSON.stringify(data.user));
            setToken(data.token);
            setUser(data.user);
            return data.user;
        } finally {
            setLoading(false);
        }
    };

    const demoLogin = async (email) => {
        return login(email, 'password123');
    };

    const register = async (formData) => {
        setLoading(true);
        try {
            const data = await api.signup(formData);
            if (data.token) {
                localStorage.setItem('dayflow_token', data.token);
                localStorage.setItem('dayflow_user', JSON.stringify(data.user));
                setToken(data.token);
                setUser(data.user);
            }
            return data;
        } finally {
            setLoading(false);
        }
    };

    const logout = () => {
        localStorage.removeItem('dayflow_token');
        localStorage.removeItem('dayflow_user');
        setToken(null);
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{ user, token, loading, login, demoLogin, register, logout, isAdmin: user?.role === 'HR_ADMIN' }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
