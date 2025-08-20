import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

const QuestionDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [question, setQuestion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [voting, setVoting] = useState(false);

  useEffect(() => {
    fetchQuestion();
  }, [id]);

  const fetchQuestion = async () => {
    try {
      setLoading(true);
      const data = await api.getQuestion(id);
      setQuestion(data);
      setError(null);
    } catch (err) {
      setError('Failed to load question');
      console.error('Error fetching question:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleVote = async (choiceId) => {
    try {
      setVoting(true);
      await api.voteOnChoice(choiceId);
      // Refresh the question to get updated vote counts
      await fetchQuestion();
    } catch (err) {
      console.error('Error voting:', err);
    } finally {
      setVoting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-white border-t-transparent mx-auto mb-4"></div>
          <p className="text-white text-lg font-medium">Loading poll details...</p>
        </div>
      </div>
    );
  }

  if (error || !question) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <p className="text-red-300 mb-4 text-lg">{error || 'Question not found'}</p>
          <Link
            to="/"
            className="px-6 py-3 bg-white text-purple-900 rounded-lg hover:bg-gray-100 transition-all duration-200 font-semibold"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  const totalVotes = question.choices.reduce((sum, choice) => sum + choice.votes, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Back Button */}
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center text-purple-200 hover:text-white transition-colors duration-200 font-medium"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Back to Polls
            </Link>
          </div>

          {/* Question Card */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4 leading-tight">
                {question.text}
              </h1>
              <div className="flex justify-center items-center space-x-6 text-purple-200">
                <span>Total votes: {totalVotes}</span>
                <span>•</span>
                <span>Published: {new Date(question.pub_date).toLocaleDateString()}</span>
              </div>
            </div>
            
            {/* Choices */}
            <div className="space-y-6 mb-8">
              {question.choices.map((choice, index) => {
                const percentage = totalVotes > 0 ? (choice.votes / totalVotes) * 100 : 0;
                return (
                  <div 
                    key={choice.id} 
                    className="group relative overflow-hidden bg-white/5 rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all duration-300 hover:bg-white/10"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <span className="text-white font-bold text-xl">{choice.text}</span>
                      <span className="text-purple-200 font-semibold text-lg">
                        {choice.votes} votes
                      </span>
                    </div>
                    
                    {/* Progress bar */}
                    <div className="w-full bg-white/10 rounded-full h-4 overflow-hidden mb-4">
                      <div
                        className="h-full bg-gradient-to-r from-purple-400 to-blue-400 rounded-full transition-all duration-1000 ease-out relative"
                        style={{ width: `${percentage}%` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"></div>
                      </div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-purple-200 font-semibold text-lg">
                        {percentage.toFixed(1)}%
                      </span>
                      <button
                        onClick={() => handleVote(choice.id)}
                        disabled={voting}
                        className={`px-6 py-3 rounded-full font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                          voting 
                            ? 'bg-purple-400/50 text-white cursor-not-allowed' 
                            : 'bg-gradient-to-r from-purple-500 to-blue-500 text-white hover:from-purple-600 hover:to-blue-600 shadow-lg hover:shadow-purple-500/50'
                        }`}
                      >
                        {voting ? 'Voting...' : 'Vote'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Share Section */}
            <div className="text-center pt-6 border-t border-white/10">
              <p className="text-purple-200 mb-4">Share this poll with friends!</p>
              <div className="flex justify-center space-x-4">
                <button className="px-4 py-2 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors">
                  Share on Twitter
                </button>
                <button className="px-4 py-2 bg-green-500 text-white rounded-full hover:bg-green-600 transition-colors">
                  Share on WhatsApp
                </button>
              </div>
            </div>
          </div>

          {/* Related Actions */}
          <div className="mt-8 text-center">
            <Link
              to="/create"
              className="inline-block px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-full hover:from-purple-600 hover:to-blue-600 transition-all duration-300 font-semibold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              ✨ Create Your Own Poll
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuestionDetailPage;
