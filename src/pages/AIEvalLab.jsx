import { useState, useEffect } from 'react';
import { BrainCircuit, Play, CheckCircle2, AlertCircle, Loader2, Sparkles, ShieldCheck } from 'lucide-react';
import './AIEvalLab.jsx';
import './AIEvalLab.css';

export default function AIEvalLab() {
    const [step, setStep] = useState('idle'); // idle, processing, complete
    const [progress, setProgress] = useState(0);
    const [logs, setLogs] = useState([]);

    const startAnalysis = () => {
        setStep('processing');
        setProgress(0);
        setLogs(['Initializing AI Gatekeeper...', 'Accessing encrypted sandbox...']);
    };

    useEffect(() => {
        if (step === 'processing') {
            const interval = setInterval(() => {
                setProgress(prev => {
                    if (prev >= 100) {
                        clearInterval(interval);
                        setStep('complete');
                        return 100;
                    }
                    const next = prev + 5;

                    // Add fake logs based on progress
                    if (next === 20) setLogs(prev => [...prev, 'Analyzing logical coherence...']);
                    if (next === 40) setLogs(prev => [...prev, 'Cross-referencing domain benchmarks...']);
                    if (next === 60) setLogs(prev => [...prev, 'Testing for structural contradictions...']);
                    if (next === 80) setLogs(prev => [...prev, 'Evaluating implementation feasibility (Tier 3)...']);
                    if (next === 95) setLogs(prev => [...prev, 'Finalizing stress test report...']);

                    return next;
                });
            }, 200);
            return () => clearInterval(interval);
        }
    }, [step]);

    return (
        <div className="ai-lab container">
            <div className="lab-header">
                <h1 className="h2 text-gradient">AI Evaluation Lab</h1>
                <p className="p-large">Harden your idea before submission. Test for logic, feasibility, and Tier readiness.</p>
            </div>

            <div className="lab-workspace">
                <div className="input-section glass-panel">
                    <div className="section-header">
                        <h3 className="h3">Prototype Sandbox</h3>
                        <div className="tier-selector">
                            <span>Target:</span>
                            <select className="tier-select">
                                <option>Tier 1: Concept Survival</option>
                                <option>Tier 2: Structural Soundness</option>
                                <option>Tier 3: Feasibility Stress</option>
                            </select>
                        </div>
                    </div>

                    <textarea
                        className="sandbox-input"
                        placeholder="Paste your idea abstract or technical mechanism here for AI stress-testing..."
                        defaultValue="I want to build a decentralized energy grid using blockchain to allow neighbors to trade excess solar power without a central utility company. The mechanism involves smart meters that act as edge validators for energy transfers..."
                    ></textarea>

                    <div className="action-bar">
                        <div className="co-pilot-hint">
                            <Sparkles size={16} className="text-gradient" />
                            <span>AI Co-Pilot is active</span>
                        </div>
                        <button
                            className="btn btn-primary"
                            onClick={startAnalysis}
                            disabled={step === 'processing'}
                        >
                            {step === 'processing' ? <Loader2 className="animate-spin" /> : <Play size={18} />}
                            {step === 'processing' ? 'Evaluating...' : 'Start Evaluation'}
                        </button>
                    </div>
                </div>

                <div className="results-section glass-panel">
                    <div className="section-header">
                        <h3 className="h3">Analysis Logs</h3>
                        {step === 'complete' && <CheckCircle2 className="text-success" size={20} />}
                    </div>

                    <div className="log-window">
                        {logs.map((log, i) => (
                            <div key={i} className="log-entry animate-fade-in">
                                <span className="timestamp">[{i + 1}]</span>
                                <span className="message">{log}</span>
                            </div>
                        ))}
                        {step === 'processing' && (
                            <div className="progress-container">
                                <div className="progress-bar" style={{ width: `${progress}%` }}></div>
                            </div>
                        )}
                        {step === 'idle' && (
                            <div className="empty-state">
                                <BrainCircuit size={48} className="text-muted" />
                                <p>Waiting for data upload...</p>
                            </div>
                        )}
                    </div>

                    {step === 'complete' && (
                        <div className="final-report animate-fade-in">
                            <div className="report-card tier-4-glow">
                                <ShieldCheck size={32} className="text-gradient" />
                                <div className="report-text">
                                    <h4>Evaluation Successful</h4>
                                    <p>Idea meets <strong>Tier 3 (Feasibility)</strong> standards. Ready for public surfacing.</p>
                                </div>
                            </div>
                            <button className="btn btn-secondary w-full" onClick={() => setStep('idle')}>
                                Reset Lab
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
