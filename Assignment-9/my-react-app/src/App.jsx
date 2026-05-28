import React, { useState } from "react";

function MoodTracker() {
  const [mood, setMood] = useState("");

  const moods = [
    { emoji: "😊", label: "Happy" },
    { emoji: "😢", label: "Sad" },
    { emoji: "😡", label: "Angry" },
    { emoji: "😴", label: "Sleepy" }
  ];

  return (
    <div style={styles.container}>
      <h1>Mood Tracker</h1>

      <div style={styles.buttons}>
        {moods.map((m, index) => (
          <button
            key={index}
            style={styles.button}
            onClick={() => setMood(m.label)}
          >
            {m.emoji}
          </button>
        ))}
      </div>

      {mood && (
        <div style={styles.result}>
          <h2>You are feeling: {mood}</h2>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "100px",
    fontFamily: "Arial"
  },
  buttons: {
    margin: "20px"
  },
  button: {
    fontSize: "30px",
    margin: "10px",
    padding: "10px",
    cursor: "pointer"
  },
  result: {
    marginTop: "20px",
    fontSize: "20px"
  }
};

export default MoodTracker;