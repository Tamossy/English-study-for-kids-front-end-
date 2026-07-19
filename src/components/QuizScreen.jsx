import { useState, useRef } from 'react';
import axios from 'axios';

export default function QuizScreen({ quizzes, onComplete }) {
  const [currentIndex, setCurrentIndex] = useState(0); 
  const [recordingId, setRecordingId] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const [aiResponse, setAiResponse] = useState({ text: '', audio: '' });

  const mediaRecorderRef = useRef(null);
  const audioChunksRef = useRef([]);

  // --- [수정된 부분] 데이터가 있을 때만 안전하게 가져옵니다 ---
  const currentQuiz = quizzes && quizzes.length > 0 ? quizzes[currentIndex] : null;

  // 퀴즈 데이터가 로딩되지 않았다면 안전하게 로딩 화면을 보여줍니다.
  if (!currentQuiz) {
    return <div className="loading-screen">문제를 불러오는 중입니다... 🚀</div>;
  }
  // ----------------------------------------------------

  const startRecording = async (quizId) => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream, { mimeType: 'audio/webm' });
      mediaRecorderRef.current = mediaRecorder;
      audioChunksRef.current = [];
      
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) audioChunksRef.current.push(event.data);
      };
      
      mediaRecorder.start();
      setRecordingId(quizId);
    } catch (err) {
      alert('마이크 접근 권한이 필요합니다.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.onstop = async () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        setIsUploading(true);
        try {
          const backendUrl = import.meta.env.VITE_API_BASE_URL;
          const formData = new FormData();
          formData.append('quizId', recordingId);
          formData.append('audioFile', audioBlob, 'response.webm');
          
          const response = await axios.post(`${backendUrl}/api/quiz/submit`, formData, {
            headers: { 'Content-Type': 'multipart/form-data' },
          });
          
          if (response.data.success) {
            const { textResponse, audioResponse } = response.data.data;
            setAiResponse({ text: textResponse, audio: audioResponse });
            const audio = new Audio(`data:audio/mp3;base64,${audioResponse}`);
            audio.play();
          }
        } catch (error) {
          alert('서버에 오디오를 제출하는 데 실패했습니다.');
        } finally {
          setIsUploading(false);
        }
      };
      mediaRecorderRef.current.stop();
      setRecordingId(null);
    }
  };

  const handleNext = () => {
    setAiResponse({ text: '', audio: '' });
    if (currentIndex < quizzes.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      onComplete();
    }
  };

  return (
    <div>
      <div className="quiz-card">
        <h2 style={{ color: '#29b6f6', marginBottom: '10px' }}>
          문제 {currentIndex + 1} / {quizzes.length}
        </h2>
        
        <h3 className="quiz-question">Q. {currentQuiz.question}</h3>
        {currentQuiz.hintImage && (
          <img src={currentQuiz.hintImage} alt="힌트" className="quiz-image" />
        )}
        
        {aiResponse.text ? (
          <div style={{ marginTop: '20px' }}>
            <div className="feedback-box">
              <div className="feedback-stt"><strong>👶 내 대답:</strong> {aiResponse.text}</div>
              <div className="feedback-tts">🔊 선생님이 칭찬하는 중...</div>
            </div>
            <button className="btn" onClick={handleNext} style={{ backgroundColor: '#66bb6a', color: '#fff' }}>
              {currentIndex < quizzes.length - 1 ? '다음 문제로 넘어가기 👉' : '결과 확인하기 🏆'}
            </button>
          </div>
        ) : (
          <div className="button-group" style={{ marginTop: '15px' }}>
            {isUploading ? (
              <button className="btn loading" disabled>채점 중이에요... ⌛</button>
            ) : recordingId === currentQuiz.id ? (
              <button className="btn stop-record" onClick={stopRecording}>
                ■ 다 말했어요!
              </button>
            ) : (
              <button className="btn start-record" onClick={() => startRecording(currentQuiz.id)}>
                🎤 {currentQuiz.type === 'sentence' ? '문장 말하기' : '정답 말하기'}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}