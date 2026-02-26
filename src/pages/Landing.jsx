import { Link } from 'react-router-dom';
import { Shield, Sparkles, Target, Zap } from 'lucide-react';
import './Landing.css';

export default function Landing() {
    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-container animate-fade-in">
                    <div className="badge-pill">
                        <Sparkles size={16} className="text-gradient" />
                        <span>The New Standard for Idea Exchange</span>
                    </div>

                    <h1 className="h1 hero-title">
                        Where Ideas Are Protected,<br />
                        <span className="text-gradient">Yet Discoverable.</span>
                    </h1>

                    <p className="p-large hero-subtitle">
                        A structured innovation exchange balancing openness with IP protection.
                        Share your vision safely through AI-evaluated tiers without exposing your full concept.
                    </p>

                    <div className="hero-actions">
                        <Link to="/feed" className="btn btn-primary btn-lg">
                            Explore Ideas
                        </Link>
                        <button className="btn btn-secondary btn-lg">
                            Submit Your Idea
                        </button>
                    </div>

                    <div className="philosophy-tags">
                        <span className="phi-tag">Visibility ≠ Access</span>
                        <span className="phi-tag">Creator Control</span>
                        <span className="phi-tag">AI Evaluated</span>
                    </div>
                </div>

                {/* Background Effects */}
                <div className="glow-sphere sphere-blue"></div>
                <div className="glow-sphere sphere-purple"></div>
            </section>

            {/* Value Prop Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="h2 text-gradient">How It Works</h2>
                        <p className="p-large">Bridging the gap between idea creators and builders securely.</p>
                    </div>

                    <div className="features-grid">
                        <div className="feature-card glass-panel">
                            <div className="icon-wrapper">
                                <Shield size={24} />
                            </div>
                            <h3 className="h3">Tiered Disclosure</h3>
                            <p className="text-secondary">Ideas start as public surface documents. Full documents remain encrypted until contracts are signed.</p>
                        </div>

                        <div className="feature-card glass-panel">
                            <div className="icon-wrapper" style={{ color: 'var(--accent-secondary)' }}>
                                <Target size={24} />
                            </div>
                            <h3 className="h3">AI Evaluation</h3>
                            <p className="text-secondary">AI screens submissions for logic and feasibility, assigning credibility tiers without claiming ownership.</p>
                        </div>

                        <div className="feature-card glass-panel">
                            <div className="icon-wrapper" style={{ color: 'var(--success)' }}>
                                <Zap size={24} />
                            </div>
                            <h3 className="h3">Demand Driven</h3>
                            <p className="text-secondary">Investors post problems. Innovators submit solutions. A seamless feed connects supply with demand.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
