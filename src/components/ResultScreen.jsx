export default function ResultScreen({ onRestart }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1 style={{ fontSize: '3rem', color: '#4fc3f7', marginBottom: '10px' }}>🎉 참 잘했어요!</h1>
      <p style={{ fontSize: '1.3rem', color: '#666', marginBottom: '40px' }}>
        모든 퀴즈를 아주 멋지게 다 풀었습니다. 최고예요! 👍
      </p>
      <button 
        className="btn start-record" 
        onClick={onRestart} 
        style={{ fontSize: '1.5rem', padding: '20px 40px', backgroundColor: '#66bb6a' }}
      >
        🔄 처음부터 다시 하기
      </button>
    </div>
  );
}