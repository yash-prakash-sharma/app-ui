import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { Card } from '../../components/common/Card';
import { Button } from '../../components/common/Button';
import { Input } from '../../components/common/Input';
import { FolderUp } from 'lucide-react';
import './Auth.css';

export const Signup = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    const { signup, login } = useAuth();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');

        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }

        setIsLoading(true);

        try {
            await signup(email, password);
            // Auto-login after successful signup
            await login(email, password);
            navigate('/');
        } catch (err) {
            setError(
                err.response?.data?.detail ||
                'An error occurred during registration.'
            );
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="auth-page">
            <Card className="auth-card" glass>
                <div className="auth-header">
                    <div className="flex justify-center mb-4">
                        <div className="flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 text-primary">
                            <FolderUp size={28} style={{ color: 'var(--color-primary)' }} />
                        </div>
                    </div>
                    <h1 className="text-h2 auth-title">Create Account</h1>
                    <p className="auth-subtitle">Get started with CloudDrop</p>
                </div>

                {error && <div className="auth-error-alert">{error}</div>}

                <form onSubmit={handleSubmit} className="auth-form">
                    <Input
                        id="email"
                        type="email"
                        label="Email Address"
                        placeholder="you@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <Input
                        id="password"
                        type="password"
                        label="Password"
                        placeholder="Create a password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                        minLength={6}
                    />

                    <Input
                        id="confirmPassword"
                        type="password"
                        label="Confirm Password"
                        placeholder="Confirm your password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        required
                        minLength={6}
                    />

                    <Button type="submit" fullWidth isLoading={isLoading} size="lg">
                        Create Account
                    </Button>
                </form>

                <div className="auth-footer">
                    Already have an account?
                    <Link to="/login" className="auth-link text-primary">
                        Log in
                    </Link>
                </div>
            </Card>
        </div>
    );
};
