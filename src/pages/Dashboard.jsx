import { BarChart3, TrendingUp, Award, Clock, Briefcase, FileCheck, Shield } from 'lucide-react';
import TierBadge from '../components/TierBadge';
import './Dashboard.css';

const MY_IDEAS = [
    { id: 101, title: 'Modular Vertical Wind Turbines', status: 'Public', tier: 2, interest: 8, views: 240 },
    { id: 102, title: 'Bio-Synthetic Carbon Capturing Fabric', status: 'Private', tier: 3, interest: 3, views: 110 }
];

const RECENT_ACTIVITY = [
    { id: 1, action: 'Interest Received', source: 'VentureNode Corp', target: 'Vertical Wind Turbines', time: '20 mins ago' },
    { id: 2, action: 'Tier 3 Upgrade', source: 'AI Gatekeeper', target: 'Carbon Capturing Fabric', time: '2 hours ago' },
    { id: 3, action: 'Profile Verified', source: 'System', target: 'Reputation +50', time: '1 day ago' }
];

export default function Dashboard() {
    return (
        <div className="dashboard container">
            <div className="dashboard-grid">
                {/* Sidebar Stats */}
                <aside className="dashboard-sidebar">
                    <div className="user-profile-summary glass-panel">
                        <div className="profile-header">
                            <div className="avatar">JD</div>
                            <div className="name-meta">
                                <span className="name">James Dyson</span>
                                <span className="role">Idea Giver</span>
                            </div>
                        </div>

                        <div className="reputation-meter">
                            <div className="rep-label">
                                <span>Reputation Score</span>
                                <span className="rep-value">1,420</span>
                            </div>
                            <div className="rep-bar-base">
                                <div className="rep-bar-fill" style={{ width: '70%' }}></div>
                            </div>
                        </div>

                        <div className="stats-list">
                            <div className="stat-item">
                                <Shield size={16} className="text-gradient" />
                                <span>Verified Provider</span>
                            </div>
                            <div className="stat-item">
                                <Award size={16} style={{ color: 'var(--warning)' }} />
                                <span>Early Adopter</span>
                            </div>
                        </div>
                    </div>

                    <div className="quick-stats glass-panel">
                        <h4 className="sidebar-title">Global Impact</h4>
                        <div className="mini-stat">
                            <BarChart3 size={20} />
                            <div className="mini-val">
                                <span>Total Views</span>
                                <strong>4.2k</strong>
                            </div>
                        </div>
                        <div className="mini-stat">
                            <TrendingUp size={20} />
                            <div className="mini-val">
                                <span>Interest Rate</span>
                                <strong>+12%</strong>
                            </div>
                        </div>
                    </div>
                </aside>

                {/* Main Dashboard Area */}
                <main className="dashboard-main">
                    <section className="dashboard-section">
                        <h2 className="h3">Active Portfolio</h2>
                        <div className="portfolio-list">
                            {MY_IDEAS.map(idea => (
                                <div key={idea.id} className="idea-row glass-panel">
                                    <div className="idea-info">
                                        <span className="idea-name">{idea.title}</span>
                                        <div className="idea-meta">
                                            <span className={`status-tag ${idea.status.toLowerCase()}`}>{idea.status}</span>
                                            <TierBadge tier={idea.tier} />
                                        </div>
                                    </div>
                                    <div className="idea-stats">
                                        <div className="v-stat">
                                            <span className="v-label">Interest</span>
                                            <span className="v-val">{idea.interest}</span>
                                        </div>
                                        <div className="v-stat">
                                            <span className="v-label">Views</span>
                                            <span className="v-val">{idea.views}</span>
                                        </div>
                                        <button className="btn btn-secondary btn-sm">Manage</button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    <section className="dashboard-section">
                        <h2 className="h3">Security & Alerts</h2>
                        <div className="activity-list glass-panel">
                            {RECENT_ACTIVITY.map(act => (
                                <div key={act.id} className="activity-item">
                                    <div className="act-dot"></div>
                                    <div className="act-content">
                                        <p><strong>{act.action}</strong> from {act.source} for <em>{act.target}</em></p>
                                        <span className="act-time">{act.time}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>
                </main>
            </div>
        </div>
    );
}
