export default function StartScreen({ onStart }) {
  return (
    <div style={{ textAlign: 'center', marginTop: '50px' }}>
      <h1 style={{ 
        fontFamily: '"Jua", sans-serif', /* 아래 글씨체와 완벽히 똑같게 강제 적용 */
        fontWeight: 'normal',            /* 제목 태그 특유의 투박한 굵기 제거 */
        fontSize: '3.5rem', 
        color: '#0288d1', 
        textShadow: '2px 2px 0px #81d4fa, 4px 4px 5px rgba(0,0,0,0.1)', 
        marginBottom: '15px',
        letterSpacing: '2px' 
      }}>
        🎈 헬로키즈 영어 퀴즈
      </h1>
      <p style={{ fontSize: '1.4rem', color: '#555', marginBottom: '40px' }}>
        마이크에 대고 씩씩하게 정답을 말해볼까요?
      </p>
      <button 
        className="btn start-record" 
        onClick={onStart} 
        style={{ fontSize: '1.5rem', padding: '20px 40px', backgroundColor: '#ff9800' }}
      >
        ▶️ 게임 시작하기
      </button>
    </div>
  );
}