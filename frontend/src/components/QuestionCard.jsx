import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const QuestionCard = ({ question, onVote, user }) => {
  const [voting, setVoting] = useState({});

  const handleVote = async (choiceId) => {
    if (voting[choiceId]) return;
    
    setVoting(prev => ({ ...prev, [choiceId]: true }));
    try {
      await onVote(choiceId);
    } catch (error) {
      console.error('Failed to vote:', error);
    } finally {
      setVoting(prev => ({ ...prev, [choiceId]: false }));
    }
  };

  const totalVotes = question.choices.reduce((sum, choice) => sum + choice.votes, 0);

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px' }}>
        <h3 className="question-text" style={{ flex: 1, marginRight: '20px' }}>
          {question.text}
        </h3>
        <Link
          to={`/question/${question.id}`}
          className="button"
          style={{ fontSize: '0.9rem', padding: '8px 16px' }}
        >
          View Details →
        </Link>
      </div>
      
      <div>
        {question.choices.map((choice, index) => {
          const percentage = totalVotes > 0 ? (choice.votes / totalVotes) * 100 : 0;
          const isVoting = voting[choice.id];
          
          return (
            <div key={choice.id} className="choice">
              <span className="choice-text">{choice.text}</span>
              <div className="vote-info">
                <span className="vote-count">{choice.votes} votes</span>
                {user ? (
                  <button
                    onClick={() => handleVote(choice.id)}
                    disabled={isVoting}
                    className="button"
                    style={{ 
                      fontSize: '0.9rem', 
                      padding: '8px 16px',
                      opacity: isVoting ? 0.6 : 1
                    }}
                  >
                    {isVoting ? 'Voting...' : 'Vote'}
                  </button>
                ) : (
                  <button
                    onClick={() => handleVote(choice.id)}
                    className="button"
                    style={{ 
                      fontSize: '0.9rem', 
                      padding: '8px 16px',
                      opacity: 0.6,
                      cursor: 'not-allowed'
                    }}
                    title="Sign in to vote"
                  >
                    Sign in to Vote
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
      
      <div style={{ marginTop: '15px', display: 'flex', justifyContent: 'space-between', fontSize: '0.9rem', color: 'rgba(255, 255, 255, 0.7)' }}>
        <span>Total votes: {totalVotes}</span>
        <span>Published: {new Date(question.pub_date).toLocaleDateString()}</span>
      </div>
    </div>
  );
};

export default QuestionCard;
