import { useState } from 'react';
import { Upload, FileText, Settings, Rocket, ChevronRight, ChevronLeft, CheckCircle, BrainCircuit } from 'lucide-react';
import './CreatorStudio.css';

const STEPS = [
    { id: 'upload', title: 'Full Document', icon: <Upload size={20} /> },
    { id: 'details', title: 'Surface Details', icon: <FileText size={20} /> },
    { id: 'exam', title: 'Tier 1 Exam', icon: <BrainCircuit size={20} /> },
    { id: 'review', title: 'Finalize', icon: <Settings size={20} /> }
];

export default function CreatorStudio() {
    const [currentStep, setCurrentStep] = useState(0);
    const [examPassed, setExamPassed] = useState(false);

    const nextStep = () => setCurrentStep(prev => Math.min(prev + 1, STEPS.length - 1));
    const prevStep = () => setCurrentStep(prev => Math.max(prev - 1, 0));

    return (
        <div className="creator-studio container">
            <div className="studio-header">
                <h1 className="h2">Creator Studio</h1>
                <p className="text-secondary">Transform your vision into a protected, discoverable asset.</p>
            </div>

            <div className="studio-layout">
                <aside className="studio-stepper">
                    {STEPS.map((step, index) => (
                        <div
                            key={step.id}
                            className={`step-item ${index === currentStep ? 'active' : ''} ${index < currentStep ? 'completed' : ''}`}
                        >
                            <div className="step-icon">
                                {index < currentStep ? <CheckCircle size={18} /> : step.icon}
                            </div>
                            <div className="step-label">
                                <span className="step-num">Step {index + 1}</span>
                                <span className="step-text">{step.title}</span>
                            </div>
                        </div>
                    ))}
                </aside>

                <main className="studio-content glass-panel">
                    {currentStep === 0 && (
                        <div className="step-view animate-fade-in">
                            <h3 className="h3">Secure Document Upload</h3>
                            <p className="text-secondary">Your full document is encrypted and never shared without a contract.</p>
                            <div className="upload-dropzone">
                                <Upload size={48} className="text-muted" />
                                <p>Drag and drop your PDF, DOCX, or Research Paper</p>
                                <button className="btn btn-secondary">Select File</button>
                            </div>
                        </div>
                    )}

                    {currentStep === 1 && (
                        <div className="step-view animate-fade-in">
                            <h3 className="h3">Define Surface Document</h3>
                            <p className="text-secondary">This is what the public sees. Don't include sensitive IP here.</p>
                            <div className="form-group">
                                <label>Idea Title</label>
                                <input type="text" placeholder="e.g. Next-Gen Graphene Desalination" className="studio-input" />
                            </div>
                            <div className="form-group">
                                <label>Public Abstract (Value Prop)</label>
                                <textarea placeholder="Describe why this matters without explaining 'how'..." className="studio-textarea"></textarea>
                            </div>
                        </div>
                    )}

                    {currentStep === 2 && (
                        <div className="step-view animate-fade-in">
                            <h3 className="h3">Tier 1: Survival Exam</h3>
                            <p className="text-secondary">Our AI will evaluate your idea for logical coherence. Passing enables Feed visibility.</p>
                            <div className="exam-card">
                                <p className="question">1. What is the fundamental problem being solved?</p>
                                <textarea className="studio-textarea-small" placeholder="Answer clearly..."></textarea>
                                <p className="question">2. Who are the primary beneficiaries?</p>
                                <textarea className="studio-textarea-small" placeholder="Target market/segment..."></textarea>
                                <button
                                    className="btn btn-secondary"
                                    onClick={() => setExamPassed(true)}
                                    disabled={examPassed}
                                >
                                    {examPassed ? 'Exam Passed' : 'Run Logic Check'}
                                </button>
                            </div>
                        </div>
                    )}

                    {currentStep === 3 && (
                        <div className="step-view animate-fade-in text-center">
                            <Rocket size={64} className="text-gradient" style={{ margin: '0 auto 24px' }} />
                            <h3 className="h3">Ready for Surface Deployment</h3>
                            <p className="text-secondary">Your idea passed Tier 1. It will be visible in the Discovery Feed upon publishing.</p>
                            <div className="publish-settings">
                                <div className="settings-row">
                                    <span>Allow Direct Interest</span>
                                    <input type="checkbox" defaultChecked />
                                </div>
                                <div className="settings-row">
                                    <span>Enable Promotion Boost</span>
                                    <input type="checkbox" />
                                </div>
                            </div>
                            <button className="btn btn-primary btn-lg" style={{ width: '100%' }}>Publish Idea</button>
                        </div>
                    )}

                    <div className="studio-footer">
                        <button className="btn btn-ghost" onClick={prevStep} disabled={currentStep === 0}>
                            <ChevronLeft size={18} />
                            Back
                        </button>
                        <button className="btn btn-primary" onClick={nextStep} disabled={currentStep === STEPS.length - 1}>
                            Next Step
                            <ChevronRight size={18} />
                        </button>
                    </div>
                </main>
            </div>
        </div>
    );
}
