import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { api } from '../api';
import QuestionCard from '../components/QuestionCard';
import AuthModal from '../components/AuthModal';

const HomePage = () => {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [user, setUser] = useState(null);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');

  useEffect(() => {
    fetchQuestions();
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const response = await api.getCurrentUser();
      setUser(response.user);
    } catch (err) {
      // User is not authenticated
      setUser(null);
    }
  };

  const fetchQuestions = async () => {
    try {
      setLoading(true);
      const data = await api.getQuestions();
      setQuestions(data);
      setError(null);
    } catch (err) {
      setError('Failed to load questions');
      console.error('Error fetching questions:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (choiceId) => {
    if (!user) {
      setAuthMode('login');
      setAuthModalOpen(true);
      return;
    }

    try {
      await api.voteOnChoice(choiceId);
      // Refresh the questions to get updated vote counts
      await fetchQuestions();
    } catch (err) {
      console.error('Error voting:', err);
      alert(err.message);
    }
  };

  const handleAuthSuccess = (userData) => {
    setUser(userData);
    setAuthModalOpen(false);
  };

  const handleLogout = async () => {
    try {
      await api.logout();
      setUser(null);
    } catch (err) {
      console.error('Error logging out:', err);
    }
  };

  const openAuthModal = (mode) => {
    setAuthMode(mode);
    setAuthModalOpen(true);
  };

  if (loading) {
    return (
      <div className="loading">
        <div className="spinner"></div>
        <p>Loading amazing polls...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container">
        <div className="error">
          <p>{error}</p>
          <button className="button" onClick={fetchQuestions}>
            Try Again
          </button>
        </div>
      </div>
    );
  }

  const totalVotes = questions.reduce((total, q) => total + q.choices.reduce((sum, c) => sum + c.votes, 0), 0);
  const totalChoices = questions.reduce((total, q) => total + q.choices.length, 0);

  return (
    <div>
      {/* Header */}
      <div className="header">
        <h1 className="title">PollVault</h1>
        <p className="subtitle">
          Discover what the world thinks! Vote on fun questions and see real-time results.
        </p>
        
        {/* Auth/User Section */}
        <div className="auth-buttons">
          {user ? (
            <div>
              <span>Welcome, {user.username}!</span>
              <button className="button" onClick={handleLogout}>
                Logout
              </button>
            </div>
          ) : (
            <div>
              <button className="button" onClick={() => openAuthModal('login')}>
                Sign In
              </button>
              <button className="button" onClick={() => openAuthModal('register')}>
                Sign Up
              </button>
            </div>
          )}
        </div>

        <Link to="/create" className="button">
          ✨ Create New Poll
        </Link>
      </div>

      {/* Stats */}
      <div className="container">
        <div className="stats">
          <div className="stat-card">
            <div className="stat-number">{questions.length}</div>
            <div className="stat-label">Active Polls</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{totalVotes}</div>
            <div className="stat-label">Total Votes</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">{totalChoices}</div>
            <div className="stat-label">Total Choices</div>
          </div>
        </div>

        {/* Questions */}
        {questions.length === 0 ? (
          <div className="card">
            <h2>🤔 No polls available yet.</h2>
            <Link to="/create" className="button">
              Create the first poll
            </Link>
          </div>
        ) : (
          <div className="questions-grid">
            {questions.map((question) => (
              <QuestionCard
                key={question.id}
                question={question}
                onVote={handleVote}
                user={user}
              />
            ))}
          </div>
        )}
      </div>

      {/* Auth Modal */}
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onAuthSuccess={handleAuthSuccess}
        mode={authMode}
      />
    </div>
  );
};

export default HomePage;
