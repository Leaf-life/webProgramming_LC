import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Players } from './players';
import './playGameMulti.css';
import { GameEvent, GameNotifier } from './gameNotifier';

export function PlayGameMulti() {
  const navigate = useNavigate();
  const userName = localStorage.getItem('userName');
  const [score, setScore] = React.useState(0);

  function getRandomButton() {
    return Math.floor(Math.random() * 5) + 1;
  }

  const [selectedButton, setSelectedButton] = React.useState(() => getRandomButton());

  async function saveScore() {
    const newScore = { name: userName, score};

    await fetch('/api/score', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(newScore),
    });

    // Let other players know the game has concluded
    GameNotifier.broadcastEvent(userName, GameEvent.End, newScore);
}

  function gameOver() {
    if (!userName) {
      navigate('/login');
      return;
    }

    saveScore()
    navigate('/game-over');
  }

  function chooseButton(button) {
    if (selectedButton === button) {
      gameOver();
      return;
    }

    setScore((currentScore) => currentScore + 1);
    setSelectedButton(getRandomButton());
  }

  return (
    <div>
      <header>
        <div className="title-img">
          <img src="8020Title.png" alt="80/20 image" />
        </div>
      </header>
      <main>
        <Players userName={userName}/>
        <p>Score: {score}</p>
        <p style={{ color: 'antiquewhite' }}>webSocket goes here</p>
        <div className="buttons">
          <button type="button" className="redButton" onClick={() => chooseButton(1)}>red button</button>
          <button type="button" className="greenButton" onClick={() => chooseButton(2)}>green button</button>
          <button type="button" className="blueButton" onClick={() => chooseButton(3)}>blue button</button>
          <button type="button" className="purpleButton" onClick={() => chooseButton(4)}>purple button</button>
          <button type="button" className="yellowButton" onClick={() => chooseButton(5)}>yellow button</button>
        </div>
        <div className="buttons" style={{ padding: '2%' }}>
          <button type="button" className="nav-button" onClick={() => gameOver()}>quit</button>
        </div>
      </main>
    </div>
  );
}
