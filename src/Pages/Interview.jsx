import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Badge from '../components/Badge';
import { getQuestions } from '../services/questions';
import useSpeechRecognition from '../hooks/useSpeechRecognition';

function Interview() {
  const navigate = useNavigate();
  const location = useLocation();
  const [questions, setQuestions] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [mode, setMode] = useState('text');
  const [textAnswer, setTextAnswer] = useState('');
  const [loading, setLoading] = useState(true);

  const { transcript, isRecording, toggleRecording, supported } = useSpeechRecognition();

  useEffect(() => {
  const fetchQuestions = async () => {
    const passed = location.state?.questions;
    const passedIndex = location.state?.currentIndex;

    if (passed && passed.length > 0) {
      setQuestions(passed);
      setCurrentIndex(passedIndex || 0);
      setLoading(false);
    } else {
      const data = await getQuestions();
      const shuffled = data.sort(() => Math.random() - 0.5).slice(0, 5);
      setQuestions(shuffled);
      setCurrentIndex(0);
      setLoading(false);
    }
  };
  fetchQuestions();
}, []);

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
        <Sidebar subtitle="Loading..." />
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div style={{ fontSize: '13px', color: 'var(--muted)' }}>Loading questions...</div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentIndex];
  const progress = ((currentIndex + 1) / questions.length) * 100;
  const finalAnswer = mode === 'text' ? textAnswer : transcript;

  const handleSubmit = () => {
    navigate('/feedback', {
      state: {
        question: currentQ,
        answer: finalAnswer,
        currentIndex,
        total: questions.length,
        questions
      }
    });
  };

  const handleSkip = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setTextAnswer('');
    } else {
      navigate('/dashboard');
    }
  };

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar subtitle="Session in progress" />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>

        {/* Progress */}
        <div style={{ fontSize: '11px', color: 'var(--muted)', marginBottom: '8px' }}>
          Question {currentIndex + 1} of {questions.length} · {currentQ.role} · {currentQ.difficulty}
        </div>
        <div style={{ background: 'var(--border)', borderRadius: '4px', height: '4px', marginBottom: '20px', overflow: 'hidden' }}>
          <div style={{ height: '100%', background: 'var(--primary)', borderRadius: '4px', width: `${progress}%`, transition: 'width 0.3s ease' }} />
        </div>

        {/* Question Card */}
        <div style={{
          background: 'var(--card)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '16px',
          marginBottom: '16px'
        }}>
          <div style={{ display: 'flex', gap: '8px', marginBottom: '10px' }}>
            <Badge type="role" label={currentQ.role} />
            <Badge type="difficulty" label={currentQ.difficulty} />
          </div>
          <div style={{ fontSize: '14px', fontWeight: '500', lineHeight: '1.5' }}>
            {currentQ.text}
          </div>
        </div>

        {/* Mode Toggle */}
        <div style={{
          display: 'flex',
          border: '1px solid var(--border)',
          borderRadius: '6px',
          overflow: 'hidden',
          width: 'fit-content',
          marginBottom: '14px'
        }}>
          {['text', 'voice'].map((m) => (
            <button key={m} onClick={() => setMode(m)} style={{
              padding: '6px 16px',
              fontSize: '11px',
              cursor: 'pointer',
              border: 'none',
              background: mode === m ? 'var(--primary)' : 'transparent',
              color: mode === m ? 'white' : 'var(--muted)',
            }}>
              {m === 'text' ? '✏️ Text' : '🎙️ Voice'}
            </button>
          ))}
        </div>

        {/* Text Mode */}
        {mode === 'text' && (
          <div style={{ marginBottom: '16px' }}>
            <textarea
              value={textAnswer}
              onChange={(e) => setTextAnswer(e.target.value)}
              placeholder="Type your answer here..."
              rows={5}
              style={{
                width: '100%',
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid var(--border)',
                borderRadius: '6px',
                padding: '10px',
                fontSize: '12px',
                color: 'var(--text)',
                resize: 'vertical',
                outline: 'none',
                boxSizing: 'border-box',
                lineHeight: '1.5',
                fontFamily: 'inherit'
              }}
            />
            <div style={{ fontSize: '10px', color: 'var(--muted)', textAlign: 'right', marginTop: '4px' }}>
              {textAnswer.length} characters
            </div>
          </div>
        )}

        {/* Voice Mode */}
        {mode === 'voice' && (
          <div style={{
            background: 'rgba(255,255,255,0.03)',
            border: '1px solid var(--border)',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'center',
            marginBottom: '16px'
          }}>
            {!supported ? (
              <div style={{ fontSize: '12px', color: 'var(--error)' }}>
                ⚠️ Voice not supported in this browser. Use Chrome.
              </div>
            ) : (
              <>
                {/* Mic Button */}
                <div
                  onClick={toggleRecording}
                  style={{
                    width: '56px',
                    height: '56px',
                    borderRadius: '50%',
                    background: isRecording ? 'rgba(239,68,68,0.25)' : 'rgba(239,68,68,0.1)',
                    border: '2px solid var(--error)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 10px',
                    cursor: 'pointer',
                    position: 'relative'
                  }}>
                  {isRecording && (
                    <div style={{
                      position: 'absolute',
                      width: '100%',
                      height: '100%',
                      borderRadius: '50%',
                      border: '2px solid var(--error)',
                      animation: 'pulse 1.5s ease-out infinite'
                    }} />
                  )}
                  <span style={{ fontSize: '22px' }}>🎙️</span>
                </div>

                <div style={{ fontSize: '11px', color: 'var(--error)', fontWeight: '500', marginBottom: '4px' }}>
                  {isRecording ? 'Recording... Click to stop' : 'Click to start recording'}
                </div>
                <div style={{ fontSize: '10px', color: 'var(--muted)' }}>
                  Speak clearly into your microphone
                </div>

                {/* Live Transcript */}
                {transcript.length > 0 && (
                  <div style={{
                    fontSize: '11px',
                    color: 'var(--text)',
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid var(--border)',
                    borderRadius: '6px',
                    padding: '8px',
                    marginTop: '10px',
                    textAlign: 'left',
                    lineHeight: '1.5'
                  }}>
                    {transcript}
                  </div>
                )}
              </>
            )}
          </div>
        )}

        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button
            onClick={handleSubmit}
            disabled={!finalAnswer.trim()}
            style={{
              background: finalAnswer.trim() ? 'var(--primary)' : 'var(--border)',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              padding: '10px 20px',
              fontSize: '12px',
              fontWeight: '500',
              cursor: finalAnswer.trim() ? 'pointer' : 'not-allowed'
            }}>
            Submit Answer →
          </button>
          <button onClick={handleSkip} style={{
            background: 'transparent',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '10px 16px',
            fontSize: '12px',
            cursor: 'pointer'
          }}>
            Skip
          </button>
        </div>
      </div>

      <style>{`
        @keyframes pulse {
          0% { transform: scale(1); opacity: 0.8; }
          100% { transform: scale(1.6); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

export default Interview;