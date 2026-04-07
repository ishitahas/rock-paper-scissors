import { useState } from "react";

export default function App() {
  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [result, setResult] = useState("");
  const [score, setScore] = useState({ user: 0, computer: 0 });
  const [rounds, setRounds] = useState(0);
  const [streak, setStreak] = useState(0);
  const [history, setHistory] = useState([]);


  const moves = ["Rock", "Paper", "Scissor"];

  // Emoji mapping
  const emojiMap = {
    Rock: "🪨",
    Paper: "📄",
    Scissor: "✂️",
  };

  const handleClick = (move) => {
    setUserMove(move);
    console.log(move);

    const randomIndex = Math.floor(Math.random() * moves.length);
    const compMove = moves[randomIndex];
    setComputerMove(compMove);

    let gameResult = "";

    if (move === compMove) {
      gameResult = "Draw";
      setStreak(0);
    } else if (
      (move === "Rock" && compMove === "Scissor") ||
      (move === "Paper" && compMove === "Rock") ||
      (move === "Scissor" && compMove === "Paper")
    ) {
      gameResult = "You Win 🎉";
      setScore((prev) => ({ ...prev, user: prev.user + 1 }));
      setStreak((prev) => prev + 1);
    } else {
      gameResult = "Computer Wins 🤖";
      setScore((prev) => ({ ...prev, computer: prev.computer + 1 }));
      setStreak(0);
    }

    setResult(gameResult);
    setRounds((prev) => prev + 1);
    setHistory((prev) => [{ userMove: move, computerMove: compMove, result: gameResult }, ...prev]);
  };

  const handleReset = () => {
    setUserMove("");
    setComputerMove("");
    setResult("");
    setScore({ user: 0, computer: 0 });
    setRounds(0);
    setStreak(0);
    setHistory([]);
  };

  return (
    <div className="container">
      <h1>Cosmic RPS</h1>

      <div className="stats">
        <div>
          Rounds
          <span>{rounds}</span>
        </div>
        <div>
          Streak
          <span>{streak} 🔥</span>
        </div>
      </div>

      <div className="buttons-container">
        <button className="action-btn" onClick={() => handleClick("Rock")}>🪨</button>
        <button className="action-btn" onClick={() => handleClick("Paper")}>📄</button>
        <button className="action-btn" onClick={() => handleClick("Scissor")}>✂️</button>
      </div>

      {userMove && computerMove && (
        <div className="moves-display">
          <div className="move-box">
            <span>You</span>
            <div className="emoji">{emojiMap[userMove]}</div>
          </div>
          <div className="move-box">
            <span>AI</span>
            <div className="emoji">{emojiMap[computerMove]}</div>
          </div>
        </div>
      )}

      {result && <div className="result">{result}</div>}

      <div className="score-board">
        <div>
          You<br/>
          <span className="score-value">{score.user}</span>
        </div>
        <div>
          AI<br/>
          <span className="score-value">{score.computer}</span>
        </div>
      </div>

      <button className="reset-btn" onClick={handleReset}>
        Reset Sequence
      </button>

      {history.length > 0 && (
        <div className="history-container">
          {history.map((record, index) => (
            <div className="history-item" key={index}>
              <span className="history-round">Round {rounds - index}</span>
              <div className="history-moves">
                 {emojiMap[record.userMove]} vs {emojiMap[record.computerMove]}
              </div>
              <span style={{ fontWeight: 600, color: record.result.includes('Win') && !record.result.includes('Computer') ? '#4ade80' : record.result.includes('Computer') ? '#f43f5e' : '#94a3b8' }}>
                {record.result}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
