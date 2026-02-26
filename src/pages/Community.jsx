import { useState } from 'react';
import { Users, MessageSquare, Heart, Share2, Award, Clock, ArrowUpCircle } from 'lucide-react';
import './Community.css';

const MOCK_THREADS = [
    {
        id: 1,
        author: 'Dr. Sarah Chen',
        rep: '2,840 XP',
        title: 'Critique of Nexus Logistics Drone Swarm Requirements',
        content: 'The 2% packet loss constraint is mathematically inconsistent with urban high-multi-path environments. We should propose a mesh-layer failover mechanism instead.',
        likes: 142,
        comments: 28,
        category: 'Analysis'
    },
    {
        id: 2,
        author: 'EngineerX',
        rep: '950 XP',
        title: 'Solid State Battery: Dendrite Prevention Breakthrough?',
        content: 'I have successfully tested the polymer-ceramic hybrid interface. It shows 90% reduction in dendrite growth at 5C charge rates. Thoughts?',
        likes: 86,
        comments: 54,
        category: 'Discovery'
    }
];

export default function Community() {
    return (
        <div className="community-hub container">
            <div className="community-header">
                <h1 className="h2 text-gradient">Community Hub</h1>
                <p className="p-large">Reputation-weighted discussions, technical debates, and collaborative problem-solving.</p>
            </div>

            <div className="community-layout">
                <aside className="community-sidebar">
                    <div className="ranking-card glass-panel">
                        <h3 className="h3">Top Contributors</h3>
                        <div className="rank-list">
                            <div className="rank-item">
                                <strong>1. Dr. Sarah Chen</strong>
                                <span className="rep-pill">Elite</span>
                            </div>
                            <div className="rank-item">
                                <strong>2. QuantumMind</strong>
                                <span className="rep-pill">Expert</span>
                            </div>
                            <div className="rank-item">
                                <strong>3. TechPioneer</strong>
                                <span className="rep-pill">Expert</span>
                            </div>
                        </div>
                        <button className="btn btn-ghost btn-sm w-full mt-4">View Leaderboard</button>
                    </div>

                    <div className="categories-list glass-panel">
                        <h4 className="sidebar-title">Channels</h4>
                        <div className="channel-item active">#general-debate</div>
                        <div className="channel-item">#tech-analysis</div>
                        <div className="channel-item">#investor-ama</div>
                        <div className="channel-item">#collaborator-match</div>
                    </div>
                </aside>

                <main className="community-feed">
                    <div className="post-creator glass-panel">
                        <div className="creator-row">
                            <div className="avatar-small">JD</div>
                            <input type="text" placeholder="Start a technical debate or share a discovery..." className="post-input" />
                        </div>
                        <div className="creator-actions">
                            <button className="btn btn-ghost btn-xs">Add Image</button>
                            <button className="btn btn-ghost btn-xs">Tag Problem</button>
                            <button className="btn btn-primary btn-sm">Post</button>
                        </div>
                    </div>

                    <div className="threads-list">
                        {MOCK_THREADS.map(thread => (
                            <div key={thread.id} className="thread-card glass-panel">
                                <div className="thread-header">
                                    <div className="author-meta">
                                        <div className="avatar-small">{thread.author[0]}</div>
                                        <div className="author-info">
                                            <span className="author-name">{thread.author}</span>
                                            <span className="rep-text">{thread.rep}</span>
                                        </div>
                                    </div>
                                    <div className="thread-category">[{thread.category}]</div>
                                </div>

                                <div className="thread-body">
                                    <h3 className="h3 thread-title">{thread.title}</h3>
                                    <p className="thread-content">{thread.content}</p>
                                </div>

                                <div className="thread-footer">
                                    <div className="footer-actions">
                                        <button className="icon-action"><Heart size={18} /> {thread.likes}</button>
                                        <button className="icon-action"><MessageSquare size={18} /> {thread.comments}</button>
                                        <button className="icon-action"><Share2 size={18} /></button>
                                    </div>
                                    <button className="btn btn-secondary btn-xs">Join Debate</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
}
