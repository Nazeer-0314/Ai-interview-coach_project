import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import ScoreRing from '../components/ScoreRing';
import FeedbackCard from '../components/FeedbackCard';
import useTextToSpeech from '../hooks/useTextToSpeech';
import scoreAnswer from '../services/aiScoring';
import { saveResult } from '../services/results';
import { useAuth } from '../context/AuthContext';

function Feedback() {
  const navigate = useNavigate();
  const location = useLocation();
  const { question, answer } = location.state || {};
  const [showIdeal, setShowIdeal] = useState(false);
  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saved, setSaved] = useState(false);
  const { speak, stop, isSpeaking } = useTextToSpeech();
  const { user } = useAuth();

  useEffect(() => {
    const getFeedback = async () => {
      if (!question || !answer) {
        navigate('/interview');


        return;
      }

      const result = await scoreAnswer(question, answer);
      setFeedback(result);
      setLoading(false);

      // Save to Firestore
      if (user) {
        console.log('User:', user?.uid);
        console.log('Question:', question);
        console.log('Answer:', answer);
        await saveResult(user.uid, {
          questionId: question.id,
          questionText: question.text,
          role: question.role,
          difficulty: question.difficulty,
          answer,
          score: result.score,
          strengths: result.strengths,
          improvements: result.improvements,
          idealAnswer: result.idealAnswer
        });
        setSaved(true);
      }
    };
    getFeedback();
  }, []);

  const handlePlayFeedback = () => {
    if (!feedback) return;
    const feedbackText = `
      Your score is ${feedback.score} out of 10.
      Strengths: ${feedback.strengths.join('. ')}.
      Areas to improve: ${feedback.improvements.join('. ')}.
      Ideal answer: ${feedback.idealAnswer}
    `;
    if (isSpeaking) {
      stop();
    } else {
      speak(feedbackText);
    }
  };

  if (loading) {
    return (
      <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
        <Sidebar subtitle="Evaluating..." />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px' }}>
          <div style={{ fontSize: '28px' }}>🧠</div>
          <div style={{ fontSize: '13px', color: 'var(--text)', fontWeight: '500' }}>
            AI is evaluating your answer...
          </div>
          <div style={{ fontSize: '11px', color: 'var(--muted)' }}>
            This takes a few seconds
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: 'var(--bg)' }}>
      <Sidebar subtitle="Feedback" />

      <div style={{ flex: 1, padding: '24px', overflowY: 'auto' }}>
        <div style={{ fontSize: '18px', fontWeight: '600', marginBottom: '4px' }}>
          Your Feedback
        </div>
        <div style={{ fontSize: '12px', color: 'var(--muted)', marginBottom: '4px' }}>
          {question?.text?.slice(0, 60)}...
        </div>

        {/* Saved indicator */}
        {saved && (
          <div style={{
            fontSize: '10px',
            color: 'var(--success)',
            marginBottom: '16px'
          }}>
            ✅ Result saved to your history
          </div>
        )}

        {/* Score Ring */}
        <ScoreRing score={feedback.score} max={10} />

        {/* Play Feedback Button */}
        <button
          onClick={handlePlayFeedback}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            background: isSpeaking ? 'rgba(239,68,68,0.1)' : 'rgba(99,102,241,0.1)',
            border: isSpeaking ? '1px solid rgba(239,68,68,0.3)' : '1px solid rgba(99,102,241,0.3)',
            color: isSpeaking ? 'var(--error)' : 'var(--primary)',
            borderRadius: '6px',
            padding: '7px 14px',
            fontSize: '11px',
            cursor: 'pointer',
            marginBottom: '16px'
          }}>
          <span style={{ fontSize: '14px' }}>{isSpeaking ? '⏹️' : '🔊'}</span>
          {isSpeaking ? 'Stop' : 'Play Feedback'}
        </button>

        {/* Strengths */}
        <FeedbackCard
          variant="green"
          title="Strengths"
          items={feedback.strengths}
        />

        {/* Improvements */}
        <FeedbackCard
          variant="amber"
          title="Improvements"
          items={feedback.improvements}
        />

        {/* Ideal Answer */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '12px',
          marginBottom: '16px'
        }}>
          <div
            onClick={() => setShowIdeal(!showIdeal)}
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              cursor: 'pointer',
              fontSize: '11px',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              color: 'var(--muted)'
            }}>
            <span>Ideal Answer</span>
            <span style={{ fontSize: '10px' }}>{showIdeal ? '▲ Hide' : '▼ Show'}</span>
          </div>
          {showIdeal && (
            <div style={{
              fontSize: '12px',
              color: 'var(--text)',
              marginTop: '10px',
              lineHeight: '1.6'
            }}>
              {feedback.idealAnswer}
            </div>
          )}
        </div>

        {/* Your Answer */}
        <div style={{
          background: 'rgba(255,255,255,0.03)',
          border: '1px solid var(--border)',
          borderRadius: '8px',
          padding: '12px',
          marginBottom: '16px'
        }}>
          <div style={{
            fontSize: '11px',
            fontWeight: '600',
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            color: 'var(--muted)',
            marginBottom: '8px'
          }}>
            Your Answer
          </div>
          <div style={{ fontSize: '12px', color: 'var(--text)', lineHeight: '1.6' }}>
            {answer}
          </div>
        </div>

        {/* Action Buttons */}
        {/* Action Buttons */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button onClick={() => {
            const { questions, currentIndex, total } = location.state || {};
            const nextIndex = (currentIndex || 0) + 1;
            if (questions && nextIndex < questions.length) {
              navigate('/interview', {
                state: { questions, currentIndex: nextIndex }
              });
            } else {
              navigate('/dashboard');
            }
          }} style={{
            background: 'var(--primary)',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            padding: '10px 20px',
            fontSize: '12px',
            fontWeight: '500',
            cursor: 'pointer'
          }}>
            {((location.state?.currentIndex || 0) + 1) >= (location.state?.total || 5)
              ? 'Finish Session ✓'
              : 'Next Question →'}
          </button>
          <button onClick={() => navigate('/dashboard')} style={{
            background: 'transparent',
            color: 'var(--text)',
            border: '1px solid var(--border)',
            borderRadius: '6px',
            padding: '10px 16px',
            fontSize: '12px',
            cursor: 'pointer'
          }}>
            Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}

export default Feedback;