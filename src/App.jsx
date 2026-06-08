import React, { useState, useEffect } from 'react';
import './index.css';

const quizData = [
  {
    category: "Threat Actors",
    question: "What is the primary objective of a 'White Hat' hacker?",
    options: ["To steal corporate data for financial gain", "To identify and patch vulnerabilities legally", "To disrupt services for political activism", "To create unidentifiable malware"],
    correct: 1
  },
  {
    category: "Network Security",
    question: "Which type of attack involves overwhelming a target server with a massive flood of internet traffic?",
    options: ["SQL Injection (SQLi)", "Cross-Site Scripting (XSS)", "Distributed Denial of Service (DDoS)", "Man-in-the-Middle (MitM)"],
    correct: 2
  },
  {
    category: "Cryptography",
    question: "Which of the following is an asymmetrical encryption algorithm?",
    options: ["AES-256", "RSA", "DES", "Blowfish"],
    correct: 1
  },
  {
    category: "Social Engineering",
    question: "What distinguishes 'Spear Phishing' from standard 'Phishing'?",
    options: ["It uses physical USB drives dropped in parking lots", "It targets a highly specific individual or organization", "It only occurs over SMS text messages", "It requires physical access to the server"],
    correct: 1
  },
  {
    category: "Vulnerability Management",
    question: "What defines a 'Zero-Day' exploit?",
    options: ["An attack executed at exactly midnight", "Malware that deletes itself leaving zero trace", "An attack targeting a vulnerability unknown to the software vendor", "A virus that takes zero days to bypass a firewall"],
    correct: 2
  },
  {
    category: "Application Security",
    question: "What is the primary target of an SQL Injection attack?",
    options: ["The user's local browser cache", "The application's backend database", "The network router's firmware", "The physical RAM of the server"],
    correct: 1
  }
];

export default function App() {
  const [appState, setAppState] = useState('intro'); // intro, quiz, results
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [score, setScore] = useState(0);
  const [fadeKey, setFadeKey] = useState(0); // Used to trigger CSS animations

  const startQuiz = () => {
    setAppState('quiz');
    setFadeKey(prev => prev + 1);
  };

  const handleNext = () => {
    if (selectedOption === quizData[currentIndex].correct) {
      setScore(prev => prev + 1);
    }

    if (currentIndex + 1 < quizData.length) {
      setCurrentIndex(prev => prev + 1);
      setSelectedOption(null);
      setFadeKey(prev => prev + 1); // Retriggers the fade-up animation
    } else {
      setAppState('results');
      setFadeKey(prev => prev + 1);
    }
  };

  const resetQuiz = () => {
    setAppState('intro');
    setCurrentIndex(0);
    setScore(0);
    setSelectedOption(null);
    setFadeKey(prev => prev + 1);
  };

  // --- RENDER: INTRO ---
  if (appState === 'intro') {
    return (
      <div key={fadeKey} className="animate-fade-up" style={{ textAlign: 'center', maxWidth: '600px' }}>
        <div style={{ fontFamily: 'var(--font-mono)', color: 'var(--accent-gold)', letterSpacing: '4px', fontSize: '0.8rem', marginBottom: '1rem' }}>
          SEC.PROTOCOL // 01
        </div>
        <h1 style={{ fontFamily: 'var(--font-serif)', fontSize: '4rem', fontWeight: 300, margin: '0 0 1rem 0' }}>
          Network <em>Defense.</em>
        </h1>
        <p style={{ color: 'var(--text-muted)', lineHeight: 1.6, marginBottom: '3rem' }}>
          This module assesses your understanding of modern threat vectors, cryptography, and application security. 
        </p>
        <button className="action-btn" onClick={startQuiz}>Initiate Assessment</button>
      </div>
    );
  }

  // --- RENDER: RESULTS ---
  if (appState === 'results') {
    const accuracy = Math.round((score / quizData.length) * 100);
    
    return (
      <div key={fadeKey} className="animate-fade-up" style={{ textAlign: 'center', maxWidth: '600px', width: '100%' }}>
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '3rem', fontWeight: 300, margin: '0 0 2rem 0' }}>
          Assessment <em>Concluded.</em>
        </h2>
        
        <div style={{ display: 'flex', justifyContent: 'center', gap: '4rem', margin: '3rem 0', borderTop: '1px solid var(--border-subtle)', borderBottom: '1px solid var(--border-subtle)', padding: '2rem 0' }}>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3rem', color: accuracy >= 70 ? '#4ade80' : 'var(--accent-gold)' }}>
              {accuracy}%
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '2px', textTransform: 'uppercase' }}>Accuracy</div>
          </div>
          <div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '3rem', color: '#fff' }}>
              {score}/{quizData.length}
            </div>
            <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', letterSpacing: '2px', textTransform: 'uppercase' }}>Raw Score</div>
          </div>
        </div>

        <button className="action-btn" onClick={resetQuiz}>Re-Initialize</button>
      </div>
    );
  }

  // --- RENDER: QUIZ ---
  const currentQ = quizData[currentIndex];
  const progressPercent = ((currentIndex) / quizData.length) * 100;

  return (
    <div style={{ width: '100%', maxWidth: '800px', padding: '2rem' }}>
      
      {/* Top Header & Smooth Progress Bar */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem' }}>
        <span style={{ color: 'var(--text-muted)' }}>QUERY {currentIndex + 1} // {quizData.length}</span>
        <span style={{ color: 'var(--accent-gold)' }}>[{currentQ.category.toUpperCase()}]</span>
      </div>
      
      <div style={{ width: '100%', height: '2px', background: 'var(--border-subtle)', marginBottom: '4rem', position: 'relative' }}>
        <div style={{ 
          position: 'absolute', top: 0, left: 0, height: '100%', background: 'var(--accent-gold)',
          width: `${progressPercent}%`, transition: 'width 0.6s cubic-bezier(0.2, 0.8, 0.2, 1)' 
        }}></div>
      </div>

      {/* Question Content (Fades up smoothly on question change) */}
      <div key={fadeKey} className="animate-fade-up">
        <h2 style={{ fontFamily: 'var(--font-serif)', fontSize: '2.2rem', fontWeight: 300, lineHeight: 1.4, margin: '0 0 3rem 0' }}>
          {currentQ.question}
        </h2>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
          {currentQ.options.map((option, idx) => (
            <button 
              key={idx}
              className={`option-btn ${selectedOption === idx ? 'selected' : ''}`}
              onClick={() => setSelectedOption(idx)}
            >
              <span className="option-letter">[{String.fromCharCode(65 + idx)}]</span>
              {option}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button 
            className="action-btn" 
            onClick={handleNext}
            disabled={selectedOption === null}
          >
            {currentIndex === quizData.length - 1 ? 'Execute Submit' : 'Next Query'}
          </button>
        </div>
      </div>

    </div>
  );
}