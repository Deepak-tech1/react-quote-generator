import { useState } from "react";

const quotes = [
  "The only way to do great work is to love what you do. – Steve Jobs",
  "Growth begins at the edge of your comfort zone. - Deepak Reddy",
  "The future belongs to those who believe in the beauty of their dreams. – Eleanor Roosevelt",
  "Happiness is not by chance, but by choice. – Jim Rohn",
  "Fear is temporary, Regret is forever. - Deepak Reddy",
  "Pain makes people chnage. - Deepak Reddy",
  
];

// Helper function to pick a random color
function randomColor() {
  const colors = [
    "#ff9a9e", "#fad0c4", "#a1c4fd", "#c2e9fb", 
    "#fcb69f", "#ffdde1", "#cfd9df", "#e2d1c3", 
    "#f6d365", "#fda085", "#a18cd1", "#fbc2eb"
  ];
  return colors[Math.floor(Math.random() * colors.length)];
}

function App() {
  const [quote, setQuote] = useState(quotes[0]);
  const [color, setColor] = useState(randomColor());
  
  function getRandomQuote() {
    const index = Math.floor(Math.random() * quotes.length);
    setQuote(quotes[index]);
    setColor(randomColor());
  }

  return (
    <div 
      style={{
        minHeight: "100vh",
        minWidth: "100vw",
        background: "linear-gradient(135deg, #48c6ef 0%, #6f86d6 100%)",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "'Poppins', Arial, sans-serif",
        transition: "background 0.8s"
      }}
    >
      <div 
        style={{
          background: `linear-gradient(120deg, ${color}, #ffffff 100%)`,
          boxShadow: "0 8px 40px rgba(0,0,0,0.15)",
          borderRadius: "2rem",
          padding: "3rem 2.5rem",
          maxWidth: "370px",
          width: "100%",
          textAlign: "center",
          position: "relative",
          transition: "background 0.8s"
        }}
      >
        <h1 
          style={{
            marginBottom: "2rem",
            color: "#2d2d2d",
            fontSize: "2rem",
            letterSpacing: "2px"
          }}
        >
          🌈 Random Quote Generator
        </h1>
        <p 
          style={{
            fontSize: "1.25rem",
            fontStyle: "italic",
            color: "#333",
            marginBottom: "2.5rem",
            minHeight: "60px",
            transition: "color 0.5s"
          }}
        >
          “{quote}”
        </p>
        <button 
          onClick={getRandomQuote}
          style={{
            padding: "0.8rem 2.2rem",
            background: `linear-gradient(90deg, ${color} 30%, #fff 100%)`,
            color: "#222",
            border: "none",
            outline: "none",
            borderRadius: "2rem",
            fontSize: "1.1rem",
            fontWeight: "bold",
            cursor: "pointer",
            boxShadow: "0 2px 15px 0 rgba(0,0,0,0.10)",
            transition: "background 0.4s, color 0.4s"
          }}
        >
          Show Another Quote
        </button>
      </div>
    </div>
  );
}

export default App;
