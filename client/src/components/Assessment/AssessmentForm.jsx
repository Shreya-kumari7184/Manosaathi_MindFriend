import React, { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { assessmentAPI } from '../../services/api';

const typeOptions = [
  { key: 'phq-9', label: 'PHQ-9 (Depression)' },
  { key: 'gad-7', label: 'GAD-7 (Anxiety)' },
  { key: 'ghq', label: 'GHQ (General Health)' },
];

const likert = [
  { value: 0, label: '0 - Not at all' },
  { value: 1, label: '1 - Several days' },
  { value: 2, label: '2 - More than half the days' },
  { value: 3, label: '3 - Nearly every day' },
];

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

const AssessmentForm = () => {
  const navigate = useNavigate();
  const query = useQuery();
  const [type, setType] = useState(() => query.get('type') || 'phq-9');
  const [questions, setQuestions] = useState([]);
  const [responses, setResponses] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem('user');
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [history, setHistory] = useState([]);

  // Load questions from JSON by type
  useEffect(() => {
    async function loadQuestions() {
      let path = '';
      if (type === 'phq-9') path = '/src/assets/assessment-phq9.json';
      else if (type === 'gad-7') path = '/src/assets/assessment-gad7.json';
      else path = '/src/assets/assessment-ghq.json';

      const res = await fetch(path);
      const data = await res.json();
      setQuestions(data);
      setResponses(Array(data.length).fill(null));
      setCurrentIndex(0);
    }
    loadQuestions();
  }, [type]);

  const total = questions.length;
  const current = currentIndex + 1;

  const handleSelect = (value) => {
    const next = [...responses];
    next[currentIndex] = value;
    setResponses(next);
  };

  const canNext = responses[currentIndex] !== null;

  const nextQuestion = () => {
    if (currentIndex < total - 1 && canNext) setCurrentIndex((i) => i + 1);
  };

  const prevQuestion = () => {
    if (currentIndex > 0) setCurrentIndex((i) => i - 1);
  };

  const handleSubmit = async () => {
    if (responses.some((r) => r === null)) return;
    setSubmitting(true);
    try {
      const score = responses.reduce((s, n) => s + Number(n || 0), 0);
      const payload = {
        userId: user?._id,
        type,
        responses,
        score,
      };
      await assessmentAPI.submitAssessment(type, payload);
      setSubmitted(true);
    } catch (e) {
      console.error(e);
    } finally {
      setSubmitting(false);
    }
  };

  const loadHistory = async () => {
    if (!user?._id) return;
    const res = await assessmentAPI.getUserAssessments(user._id);
    setHistory(res.data || []);
  };

  useEffect(() => {
    if (submitted) loadHistory();
  }, [submitted]);

  const totalScore = responses.reduce((s, n) => s + Number(n || 0), 0);

  const riskLevel = useMemo(() => {
    const t = type;
    if (t === 'phq-9') {
      if (totalScore >= 20) return 'high';
      if (totalScore >= 10) return 'medium';
      return 'low';
    }
    if (t === 'gad-7') {
      if (totalScore >= 15) return 'high';
      if (totalScore >= 5) return 'medium';
      return 'low';
    }
    // ghq simple bands
    if (totalScore >= 20) return 'high';
    if (totalScore >= 8) return 'medium';
    return 'low';
  }, [type, totalScore]);

  if (submitted) {
    return (
      <div className="max-w-3xl mx-auto p-4">
        <div className="bg-green-50 border border-green-200 rounded-lg p-6 text-green-900">
          <h2 className="text-xl font-semibold mb-2">Thank you, your responses have been saved.</h2>
          <div className="flex gap-3 mt-4">
            <button
              className="px-4 py-2 bg-primary-600 hover:bg-primary-700 text-white rounded"
              onClick={loadHistory}
            >
              View Past Assessments
            </button>
            <button
              className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-800 rounded"
              onClick={() => navigate('/student-dashboard')}
            >
              Back to Dashboard
            </button>
          </div>
        </div>

        {/* Risk-based actions */}
        <div className="mt-6">
          {riskLevel === 'high' && (
            <div className="bg-red-50 border border-red-200 text-red-900 p-4 rounded">
              <div className="font-semibold">High risk detected</div>
              <p className="text-sm mt-1">Consider immediate support. If you are in crisis, contact local emergency services or reach out to a trusted counselor.</p>
              <a
                href="tel:112"
                className="inline-block mt-2 px-3 py-2 bg-red-600 text-white rounded"
              >Call Emergency</a>
            </div>
          )}
          {riskLevel === 'medium' && (
            <div className="bg-yellow-50 border border-yellow-200 text-yellow-900 p-4 rounded">
              <div className="font-semibold">Moderate risk</div>
              <p className="text-sm mt-1">We recommend creating a coping plan and optionally chatting with our AI assistant.</p>
              <button className="mt-2 px-3 py-2 bg-yellow-600 text-white rounded">Start AI Plan</button>
            </div>
          )}
          {riskLevel === 'low' && (
            <div className="bg-blue-50 border border-blue-200 text-blue-900 p-4 rounded">
              <div className="font-semibold">Low risk</div>
              <p className="text-sm mt-1">Explore our Resource Hub and consider peer support when available.</p>
              <button className="mt-2 px-3 py-2 bg-blue-600 text-white rounded" onClick={() => navigate('/student-dashboard')}>Go to Resource Hub</button>
            </div>
          )}
        </div>

        {history.length > 0 && (
          <div className="mt-6">
            <h3 className="text-lg font-semibold mb-3">Past Assessments</h3>
            <div className="space-y-3">
              {history.map((item) => (
                <div key={item._id} className="border rounded p-3 flex items-center justify-between">
                  <div>
                    <div className="font-medium">{item.assessmentType}</div>
                    <div className="text-sm text-gray-600">{new Date(item.createdAt).toLocaleString()}</div>
                  </div>
                  <div className="text-sm">Score: <span className="font-semibold">{item.score}</span></div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-4">
      <div className="bg-white rounded-xl shadow p-5">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Wellness Assessment</h1>
          <select
            aria-label="Assessment Type"
            className="border rounded px-3 py-2"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            {typeOptions.map((opt) => (
              <option key={opt.key} value={opt.key}>{opt.label}</option>
            ))}
          </select>
        </div>

        <div className="text-sm text-gray-600 mb-2">Question {current} of {total}</div>

        {questions.length > 0 && (
          <div className="border rounded-lg p-4 bg-gray-50">
            <div className="font-medium mb-3">{questions[currentIndex]}</div>
            <fieldset className="space-y-2">
              {likert.map((opt) => (
                <label key={opt.value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name={`q_${currentIndex}`}
                    value={opt.value}
                    checked={responses[currentIndex] === opt.value}
                    onChange={() => handleSelect(opt.value)}
                  />
                  <span>{opt.label}</span>
                </label>
              ))}
            </fieldset>
          </div>
        )}

        <div className="flex items-center justify-between mt-4">
          <button
            className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200"
            onClick={prevQuestion}
            disabled={currentIndex === 0}
          >
            Previous
          </button>
          {currentIndex < total - 1 ? (
            <button
              className="px-4 py-2 rounded bg-primary-600 text-white disabled:opacity-50"
              onClick={nextQuestion}
              disabled={!canNext}
            >
              Next
            </button>
          ) : (
            <button
              className="px-4 py-2 rounded bg-primary-600 text-white disabled:opacity-50"
              onClick={handleSubmit}
              disabled={submitting || responses.some((r) => r === null)}
            >
              {submitting ? 'Submitting...' : 'Submit'}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default AssessmentForm;


