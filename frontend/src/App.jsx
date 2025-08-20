import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import QuestionDetailPage from './pages/QuestionDetailPage';
import CreateQuestionPage from './pages/CreateQuestionPage';

function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/question/:id" element={<QuestionDetailPage />} />
          <Route path="/create" element={<CreateQuestionPage />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
