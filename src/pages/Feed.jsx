import { useState } from 'react';
import { Search, Filter, SlidersHorizontal, Flame } from 'lucide-react';
import IdeaCard from '../components/IdeaCard';
import './Feed.css';

const MOCK_IDEAS = [
    {
        id: 1,
        title: 'Quantum-Safe Decentralized Identity',
        abstract: 'A protocol for identity verification that remains secure against quantum computing attacks using lattice-based cryptography, designed for high-compliance fintech environments.',
        category: 'Cybersecurity',
        tier: 4,
        timeAgo: '2h ago',
        tags: ['web3', 'fintech', 'quantum'],
        views: 1240,
        comments: 86
    },
    {
        id: 2,
        title: 'Kinetic Energy Harvesting from Server Racks',
        abstract: 'Mechanical dampening system that converts server rack micro-vibrations and cooling fan exhaust into electrical energy, reducing data center power consumption by 4-7%.',
        category: 'Hardware & Energy',
        tier: 3,
        timeAgo: '5h ago',
        tags: ['sustainability', 'datacenter'],
        views: 890,
        comments: 42
    },
    {
        id: 3,
        title: 'AI-Guided Automated Hydroponics',
        abstract: 'A modular sensor array and AI control system for vertical farming that dynamically adjusts nutrient mix and lighting based on real-time plant stress optical analysis.',
        category: 'AgriTech',
        tier: 2,
        timeAgo: '1d ago',
        tags: ['ai', 'farming', 'hardware'],
        views: 532,
        comments: 14
    },
    {
        id: 4,
        title: 'Next-Gen Solid State Battery Architecture',
        abstract: 'New approach to electrolyte structuring for solid-state EV batteries that theoretically prevents dendrite formation completely while allowing 10C charge rates.',
        category: 'Material Science',
        tier: 1,
        timeAgo: '2d ago',
        tags: ['ev', 'battery', 'deeptech'],
        views: 2150,
        comments: 312
    }
];

export default function Feed() {
    const [activeTab, setActiveTab] = useState('for-you');

    return (
        <div className="feed-page container">
            <div className="feed-header">
                <h1 className="h2">Discovery</h1>
                <p className="text-secondary">Discover vetted ideas, tailored to your interests.</p>
            </div>

            <div className="feed-controls">
                <div className="search-bar glass-panel">
                    <Search size={20} className="text-muted" />
                    <input
                        type="text"
                        placeholder="Search ideas, categories, or tags..."
                        className="search-input"
                    />
                </div>

                <button className="btn btn-secondary filter-btn">
                    <Filter size={18} />
                    <span>Filters</span>
                </button>
            </div>

            <div className="feed-layout">
                <aside className="feed-sidebar">
                    <div className="sidebar-section">
                        <h3 className="sidebar-title">Feeds</h3>
                        <ul className="sidebar-nav">
                            <li
                                className={`sidebar-item ${activeTab === 'for-you' ? 'active' : ''}`}
                                onClick={() => setActiveTab('for-you')}
                            >
                                <Flame size={18} className={activeTab === 'for-you' ? 'text-gradient' : ''} />
                                <span>For You</span>
                            </li>
                            <li
                                className={`sidebar-item ${activeTab === 'trending' ? 'active' : ''}`}
                                onClick={() => setActiveTab('trending')}
                            >
                                <SlidersHorizontal size={18} />
                                <span>Trending</span>
                            </li>
                            <li
                                className={`sidebar-item ${activeTab === 'problems' ? 'active' : ''}`}
                                onClick={() => setActiveTab('problems')}
                            >
                                <Search size={18} />
                                <span>Investor Problems</span>
                            </li>
                        </ul>
                    </div>

                    <div className="sidebar-section">
                        <h3 className="sidebar-title">Categories</h3>
                        <div className="category-tags">
                            <span className="cat-pill">Software</span>
                            <span className="cat-pill">Hardware</span>
                            <span className="cat-pill">BioTech</span>
                            <span className="cat-pill">FinTech</span>
                            <span className="cat-pill">DeepTech</span>
                            <span className="cat-pill active">All Categories</span>
                        </div>
                    </div>
                </aside>

                <div className="feed-content">
                    <div className="ideas-grid">
                        {MOCK_IDEAS.map(idea => (
                            <IdeaCard key={idea.id} idea={idea} />
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
