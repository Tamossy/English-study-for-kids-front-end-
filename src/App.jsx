import { useState, useEffect } from 'react';
import axios from 'axios';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import './App.css';

function App() {
  const [appState, setAppState] = useState('start'); 
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const backendUrl = import.meta.env.VITE_API_BASE_URL;
        const response = await axios.get(`${backendUrl}/api/quiz`);
        // 데이터가 성공적으로 오고 배열이 비어있지 않을 때만 저장
        if (response.data.success && response.data.data) {
          setQuizzes(response.data.data);
        }
      } catch (error) {
        console.error('백엔드 통신 에러:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchQuizzes();
  }, []);

  // 1. 로딩 중일 때
  if (loading) return <div className="loading-screen">잠시만 기다려주세요! 🚀</div>;

  // 2. 데이터가 없는데 퀴즈 화면으로 넘어가려 할 때를 대비한 방어 코드
  if (appState === 'quiz' && quizzes.length === 0) {
    return <div className="loading-screen">퀴즈를 불러오지 못했습니다. 잠시 후 다시 시도해주세요.</div>;
  }

  return (
    <div className="app-container">
      {appState === 'start' && (
        <StartScreen onStart={() => setAppState('quiz')} />
      )}
      
      {appState === 'quiz' && quizzes.length > 0 && (
        <QuizScreen 
          quizzes={quizzes} 
          onComplete={() => setAppState('result')} 
        />
      )}
      
      {appState === 'result' && (
        <ResultScreen onRestart={() => setAppState('start')} />
      )}
    </div>
  );
}

export default App;