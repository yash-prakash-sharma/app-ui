import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { LogOut, User, FolderUp } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { Button } from '../common/Button';
import './Navbar.css';

export const Navbar = () => {
    const { isAuthenticated, user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="navbar-brand">
                    <FolderUp className="navbar-icon" />
                    <span>CloudDrop</span>
                </Link>

                <div className="navbar-links">
                    {isAuthenticated ? (
                        <>
                            <div className="navbar-user">
                                <User size={18} />
                                <span className="user-email">{user?.email}</span>
                            </div>
                            <Button
                                variant="ghost"
                                size="sm"
                                onClick={handleLogout}
                                className="logout-btn"
                            >
                                <LogOut size={16} />
                                Logout
                            </Button>
                        </>
                    ) : (
                        <>
                            <Link to="/login">
                                <Button variant="ghost" size="sm">Login</Button>
                            </Link>
                            <Link to="/signup">
                                <Button variant="primary" size="sm">Sign Up</Button>
                            </Link>
                        </>
                    )}
                </div>
            </div>
        </nav>
    );
};
