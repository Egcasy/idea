import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Lightbulb, LayoutGrid, Bell, User, Target, BrainCircuit, Menu, X } from 'lucide-react';
import './Navigation.css';

export default function Navigation() {
    const location = useLocation();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);
    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <header className="navbar glass-panel-nav">
            <div className="container nav-container">
                <Link to="/" className="brand" onClick={closeMobileMenu}>
                    <Lightbulb className="brand-icon" size={28} />
                    <span className="brand-text text-gradient">IdeaExchange</span>
                </Link>

                <button className="mobile-toggle" onClick={toggleMobileMenu}>
                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>

                <nav className={`nav-links ${isMobileMenuOpen ? 'mobile-open' : ''}`}>
                    <Link
                        to="/feed"
                        className={`nav-link ${location.pathname === '/feed' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <LayoutGrid size={20} />
                        <span>Discovery Feed</span>
                    </Link>

                    <Link
                        to="/problems"
                        className={`nav-link ${location.pathname === '/problems' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Target size={20} />
                        <span>Problem Board</span>
                    </Link>

                    <Link
                        to="/ai-lab"
                        className={`nav-link ${location.pathname === '/ai-lab' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <BrainCircuit size={20} />
                        <span>AI Lab</span>
                    </Link>

                    <Link
                        to="/studio"
                        className={`nav-link ${location.pathname === '/studio' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Lightbulb size={20} />
                        <span>Studio</span>
                    </Link>

                    <Link
                        to="/marketplace"
                        className={`nav-link ${location.pathname === '/marketplace' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <TrendingUp size={20} />
                        <span>Marketplace</span>
                    </Link>

                    <Link
                        to="/community"
                        className={`nav-link ${location.pathname === '/community' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Users size={20} />
                        <span>Community</span>
                    </Link>

                    <Link
                        to="/insights"
                        className={`nav-link ${location.pathname === '/insights' ? 'active' : ''}`}
                        onClick={closeMobileMenu}
                    >
                        <Activity size={20} />
                        <span>Insights</span>
                    </Link>

                    <div className="nav-actions">
                        <button className="btn btn-ghost icon-btn">
                            <Bell size={20} />
                        </button>
                        <Link to="/dashboard" className="btn btn-secondary user-btn" onClick={closeMobileMenu}>
                            <User size={18} />
                            <span>Profile</span>
                        </Link>
                        <Link to="/studio" className="btn btn-primary" onClick={closeMobileMenu}>
                            Submit Idea
                        </Link>
                    </div>
                </nav>
            </div>
        </header>
    );
}
