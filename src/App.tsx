import CircleCanvas from './components/CircleCanvas';
import './App.css';

function App() {
  return (
    <div className="App">
      <header>
        <h1>원 지름 맞추기 챌린지</h1>
        <p>원의 중심을 통과하는 선을 그려 실제 지름에 얼마나 근접하는지 확인해보세요.</p>
      </header>
      <main>
        <CircleCanvas />
      </main>
    </div>
  );
}

export default App;
