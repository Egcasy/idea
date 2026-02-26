import { useState } from 'react';
import { MessageSquare, Lock, Briefcase, FileText, Send, ShieldCheck, DollarSign } from 'lucide-react';
import './ContractRoom.css';

const MOCK_MESSAGES = [
    { id: 1, sender: 'Investor', text: 'We are very impressed with the Tier 3 feasibility report. We are considering a $50k initial grant for Tier 4 readiness.', time: '10:42 AM' },
    { id: 2, sender: 'Creator', text: 'Thank you. I have additional data on the graphene scalability. Are you open to a 2% equity option upon Tier 4 completion?', time: '11:05 AM' }
];

export default function ContractRoom() {
    const [messages, setMessages] = useState(MOCK_MESSAGES);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input) return;
        setMessages([...messages, { id: Date.now(), sender: 'Creator', text: input, time: 'Now' }]);
        setInput('');
    };

    return (
        <div className="contract-room container">
            <div className="room-header">
                <div className="header-main">
                    <h1 className="h2">Deal Room: Vertical Wind Turbines</h1>
                    <p className="text-secondary">IP Protected Negotiation Space • Nexus Logistics Portfolio</p>
                </div>
                <div className="escrow-status glass-panel">
                    <ShieldCheck size={20} className="text-success" />
                    <div className="escrow-meta">
                        <span>Escrow Status</span>
                        <strong>Active (Locked)</strong>
                    </div>
                </div>
            </div>

            <div className="room-layout">
                <main className="chat-section glass-panel">
                    <div className="chat-window">
                        {messages.map(msg => (
                            <div key={msg.id} className={`chat-bubble ${msg.sender.toLowerCase()}`}>
                                <div className="bubble-header">
                                    <span>{msg.sender}</span>
                                    <span className="time">{msg.time}</span>
                                </div>
                                <div className="bubble-text">{msg.text}</div>
                            </div>
                        ))}
                    </div>
                    <div className="chat-input-area">
                        <input
                            type="text"
                            placeholder="Type your message..."
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                        />
                        <button className="btn btn-primary" onClick={handleSend}>
                            <Send size={18} />
                        </button>
                    </div>
                </main>

                <aside className="deal-terms glass-panel">
                    <h3 className="h3">Proposed Terms</h3>

                    <div className="term-card">
                        <div className="term-icon"><DollarSign size={20} /></div>
                        <div className="term-info">
                            <span>Funding Amount</span>
                            <strong>$150,000 USD</strong>
                        </div>
                    </div>

                    <div className="term-card">
                        <div className="term-icon"><Briefcase size={20} /></div>
                        <div className="term-info">
                            <span>Equity Share</span>
                            <strong>5.0%</strong>
                        </div>
                    </div>

                    <div className="term-card">
                        <div className="term-icon"><FileText size={20} /></div>
                        <div className="term-info">
                            <span>License Type</span>
                            <strong>Exclusive (Sectoral)</strong>
                        </div>
                    </div>

                    <div className="deal-actions">
                        <button className="btn btn-secondary w-full">Request Revision</button>
                        <button className="btn btn-primary w-full">Accept & Sign</button>
                    </div>

                    <div className="security-notice">
                        <Lock size={14} />
                        <span>This interaction is cryptographically recorded for Governance arbitration.</span>
                    </div>
                </aside>
            </div>
        </div>
    );
}
