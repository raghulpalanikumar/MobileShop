import { Link } from 'react-router-dom';
import { ShoppingCart, User, LogOut, Shield } from 'lucide-react';
import './Navbar.css';

const Navbar = ({ user, onLogout }) => {
    return (
        <nav className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-logo">
                    <ShoppingCart size={28} />
                    <span>MobileStore</span>
                </Link>

                <div className="navbar-search">
                    <input type="text" placeholder="Search for mobile accessories..." />
                </div>

                <div className="navbar-actions">
                    {user ? (
                        <>
                            <span className="user-name">
                                <User size={18} />
                                {user.name}
                            </span>
                            {user.role === 'admin' && (
                                <Link to="/admin" className="btn-admin">
                                    <Shield size={18} />
                                    Admin
                                </Link>
                            )}
                            <button onClick={onLogout} className="btn-logout">
                                <LogOut size={18} />
                                Logout
                            </button>
                        </>
                    ) : (
                        <>
                            <Link to="/login" className="btn-nav">Login</Link>
                            <Link to="/signup" className="btn-nav btn-signup">Sign Up</Link>
                        </>
                    )}
                    <div className="cart-icon">
                        <ShoppingCart size={24} />
                        <span className="cart-badge">0</span>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
