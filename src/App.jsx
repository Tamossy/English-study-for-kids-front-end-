import { useState, useEffect } from 'react';
import axios from 'axios';
import StartScreen from './components/StartScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import './App.css';

function App() {
  // 화면의 흐름을 관리합니다: 'start'(대문) -> 'quiz'(문제풀이) -> 'result'(끝)
  const [appState, setAppState] = useState('start'); 
  const [quizzes, setQuizzes] = useState([]);
  const [loading, setLoading] = useState(true);

  // 앱이 켜질 때 퀴즈 데이터(백엔드 API)를 미리 싹 가져옵니다.
  useEffect(() => {
    const fetchQuizzes = async () => {
      try {
        const backendUrl = import.meta.env.VITE_API_BASE_URL;
        const response = await axios.get(`${backendUrl}/api/quiz`);
        if (response.data.success) {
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

  if (loading) return <div className="loading-screen">잠시만 기다려주세요! 🚀</div>;

  return (
    <div className="app-container">
      {/* 1. 시작 화면 */}
      {appState === 'start' && (
        <StartScreen onStart={() => setAppState('quiz')} />
      )}
      
      {/* 2. 문제 풀이 화면 */}
      {appState === 'quiz' && (
        <QuizScreen 
          quizzes={quizzes} 
          onComplete={() => setAppState('result')} 
        />
      )}
      
      {/* 3. 최종 결과 화면 */}
      {appState === 'result' && (
        <ResultScreen onRestart={() => setAppState('start')} />
      )}
    </div>
  );
}

export default App;