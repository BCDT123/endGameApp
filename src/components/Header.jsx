function Header({ className, text }) {
  function getGameMessage(className, text) {
    if (className.includes("win")) {
      return { title: "You win!", subtitle: "Well done! 🎉" };
    }
    if (className.includes("lost")) {
      return {
        title: "Game over!",
        subtitle: "You lose! Better start learning Assembly 😭",
      };
    }
    if (text != "") {
      return {
        title: text,
        subtitle: "",
      };
    }
    return { title: "", subtitle: "" };
  }

  const { title, subtitle } = getGameMessage(className, text);

  return (
    <header>
      <h1>Assembly: Endgame</h1>
      <p>
        Guess the word in under 8 attempts to keep the programming world safe
        from Assembly!
      </p>
      <section aria-live="polite" role="status" className={className}>
        <h2>{title}</h2>
        <h3>{subtitle}</h3>
      </section>
    </header>
  );
}

export default Header;
