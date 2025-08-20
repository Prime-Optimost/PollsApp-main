import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';

const CreateQuestionPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    text: '',
    choices: ['', '']
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleQuestionChange = (e) => {
    setFormData(prev => ({
      ...prev,
      text: e.target.value
    }));
  };

  const handleChoiceChange = (index, value) => {
    const newChoices = [...formData.choices];
    newChoices[index] = value;
    setFormData(prev => ({
      ...prev,
      choices: newChoices
    }));
  };

  const addChoice = () => {
    setFormData(prev => ({
      ...prev,
      choices: [...prev.choices, '']
    }));
  };

  const removeChoice = (index) => {
    if (formData.choices.length > 2) {
      const newChoices = formData.choices.filter((_, i) => i !== index);
      setFormData(prev => ({
        ...prev,
        choices: newChoices
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validation
    if (!formData.text.trim()) {
      setError('Question text is required');
      return;
    }

    const validChoices = formData.choices.filter(choice => choice.trim());
    if (validChoices.length < 2) {
      setError('At least 2 choices are required');
      return;
    }

    try {
      setLoading(true);
      setError('');
      
      await api.createQuestion({
        text: formData.text.trim(),
        choices: validChoices
      });

      // Redirect to home page
      navigate('/');
    } catch (err) {
      setError('Failed to create question. Please try again.');
      console.error('Error creating question:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-3xl mx-auto">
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

          {/* Create Form */}
          <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl">
            <div className="text-center mb-8">
              <h1 className="text-4xl font-bold text-white mb-4">Create New Poll</h1>
              <p className="text-purple-200 text-lg">Share your question with the world!</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              {error && (
                <div className="bg-red-500/20 border border-red-400/50 text-red-200 px-6 py-4 rounded-xl">
                  {error}
                </div>
              )}

              {/* Question Input */}
              <div>
                <label htmlFor="question" className="block text-white font-semibold text-lg mb-3">
                  Your Question
                </label>
                <textarea
                  id="question"
                  value={formData.text}
                  onChange={handleQuestionChange}
                  className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-purple-300 resize-none"
                  rows="4"
                  placeholder="Enter your question here... (e.g., 'Would you rather have the ability to fly or be invisible?')"
                  required
                />
              </div>

              {/* Choices */}
              <div>
                <label className="block text-white font-semibold text-lg mb-4">
                  Choices
                </label>
                <div className="space-y-4">
                  {formData.choices.map((choice, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="flex-1 relative">
                        <input
                          type="text"
                          value={choice}
                          onChange={(e) => handleChoiceChange(index, e.target.value)}
                          className="w-full px-6 py-4 bg-white/10 border border-white/20 rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent text-white placeholder-purple-300"
                          placeholder={`Choice ${index + 1}`}
                          required
                        />
                        <div className="absolute right-4 top-1/2 transform -translate-y-1/2 text-purple-300 font-bold">
                          {index + 1}
                        </div>
                      </div>
                      {formData.choices.length > 2 && (
                        <button
                          type="button"
                          onClick={() => removeChoice(index)}
                          className="px-4 py-4 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-xl transition-all duration-200"
                        >
                          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      )}
                    </div>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={addChoice}
                  className="mt-4 px-6 py-3 text-purple-300 hover:text-purple-200 hover:bg-purple-500/20 rounded-xl transition-all duration-200 font-medium flex items-center"
                >
                  <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add Choice
                </button>
              </div>

              {/* Submit Buttons */}
              <div className="flex space-x-4 pt-6">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 px-8 py-4 bg-gradient-to-r from-purple-500 to-blue-500 text-white rounded-xl hover:from-purple-600 hover:to-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 font-bold text-lg shadow-lg hover:shadow-xl transform hover:scale-105"
                >
                  {loading ? (
                    <span className="flex items-center justify-center">
                      <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Creating...
                    </span>
                  ) : (
                    '✨ Create Poll'
                  )}
                </button>
                <Link
                  to="/"
                  className="px-8 py-4 border border-white/20 text-white rounded-xl hover:bg-white/10 transition-all duration-300 font-semibold text-lg"
                >
                  Cancel
                </Link>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateQuestionPage;
