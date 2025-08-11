import "./App.css";
import Header from "./components/Header";
import { languages } from "./languages.js";
import { useState } from "react";
import { clsx } from "clsx";
import { getFarewellText, getWord } from "./utils.js";
import Confetti from "react-confetti";

function App() {
  const [currentWord, setcurrentWord] = useState(() => getWord());
  const [userLetter, setLetter] = useState([]);

  const wrongCount = userLetter.filter(
    (item) => !currentWord.toUpperCase().includes(item)
  ).length;

  const msj =
    wrongCount &&
    !currentWord.toUpperCase().includes(userLetter[userLetter.length - 1])
      ? getFarewellText(languages[wrongCount - 1].name)
      : "";

  const lostGame = wrongCount >= languages.length - 1;

  const isGameOver =
    lostGame ||
    currentWord
      .toUpperCase()
      .split("")
      .every((item) => userLetter.includes(item));

  const languagesList = languages.map((lan, index) => {
    const styles = {
      backgroundColor: lan.backgroundColor,
      color: lan.color,
    };
    const className = clsx({
      lost: index < wrongCount,
    });

    return (
      <span key={lan.name} className={className} style={styles}>
        {lan.name}
      </span>
    );
  });

  const lettersWord = String(currentWord)
    .toUpperCase()
    .split("")
    .map((char, index) => {
      let dead = lostGame;
      return (
        <span key={index} className={clsx({ letter: "letter", dead: dead })}>
          {dead || userLetter.includes(char) ? char : ""}
        </span>
      );
    });

  const keyboard = String("abcdefghijklmnopqrstuvwxyz")
    .toUpperCase()
    .split("")
    .map((letterBtn) => {
      let on = "";
      if (userLetter.includes(letterBtn)) {
        on = "dead";
        if (currentWord.toUpperCase().split("").includes(letterBtn)) {
          on = "alive";
        }
      }
      //clsx
      return (
        <button
          key={letterBtn}
          onClick={() => selectLetter(letterBtn)}
          className={on}
          aria-disabled={userLetter.includes(letterBtn)}
          aria-label={`Letter ${letterBtn}`}
          disabled={isGameOver}
        >
          {letterBtn}
        </button>
      );
    });

  function selectLetter(letter) {
    if (!userLetter.includes(letter)) {
      setLetter([...userLetter, letter]);
    }
  }

  function header() {
    const className = clsx({
      notice: "notice",
      lost: lostGame,
      win: isGameOver && !lostGame,
      kill: msj != "",
    });
    return <Header className={className} text={msj} />;
  }

  function resetGame() {
    setLetter([]);
    setcurrentWord(getWord());
  }

  return (
    <main>
      {isGameOver && !lostGame ? <Confetti /> : ""}
      {header()}
      <section className="languajesList">{languagesList}</section>
      <section className="word">{lettersWord}</section>
      {/* Accesibilidad para screen readers  */}
      <section className="sr-only" aria-live="polite" role="status">
        <p>
          {currentWord.includes(userLetter[userLetter.length - 1])
            ? `Correct! The letter ${
                userLetter[userLetter.length - 1]
              } is in the word.`
            : `Sorry, the letter ${
                userLetter[userLetter.length - 1]
              } is not in the word.`}
          You have 4 attempts left.
        </p>

        <p>
          Current word:
          {currentWord
            .split("")
            .map((letter) =>
              userLetter.includes(letter) ? letter + "." : "blank."
            )
            .join(" ")}
        </p>
      </section>

      <section className="keyboard">{keyboard}</section>
      {isGameOver && (
        <button className="new-game" onClick={() => resetGame()}>
          New Game
        </button>
      )}
    </main>
  );
}

export default App;
