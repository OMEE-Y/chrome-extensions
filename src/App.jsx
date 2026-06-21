import { useEffect, useState, useRef } from "react";

function App() {
  // --- Focus Blocker State ---
  const [site, setSite] = useState("");
  const [sites, setSites] = useState([]);

  // --- Pomodoro State ---
  const [timeLeft, setTimeLeft] = useState(25 * 60); // 25 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [isBreak, setIsBreak] = useState(false);
  const timerRef = useRef(null);

  // --- Waifu Dialogue Logic ---
  const [waifuMessage, setWaifuMessage] = useState("Ganbare! Let's stay focused today, Senpai! ✨");

  useEffect(() => {
    loadSites();
    return () => clearInterval(timerRef.current);
  }, []);

  // Handle Timer Countdown
  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            clearInterval(timerRef.current);
            setIsRunning(false);
            
            // Switch modes when timer hits 0
            if (!isBreak) {
              setIsBreak(true);
              setWaifuMessage("Otsukaresama! You worked hard! Time for a short break~ 🌸");
              return 5 * 60; // 5 minute break
            } else {
              setIsBreak(false);
              setWaifuMessage("Break is over! Time to get back to work, Senpai! 🔥");
              return 25 * 60; // 25 minute focus
            }
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(timerRef.current);
    }
    return () => clearInterval(timerRef.current);
  }, [isRunning, isBreak]);

  // --- Chrome Storage Logic ---
  async function loadSites() {
    if (typeof chrome !== "undefined" && chrome.storage) {
      const result = await chrome.storage.sync.get("sites");
      setSites(result.sites || []);
    } else {
      // Fallback for local development testing
      setSites(["youtube.com", "twitter.com"]);
    }
  }

  async function addSite() {
    if (!site.trim()) return;
    const updatedSites = [...sites, site.trim().toLowerCase()];

    if (typeof chrome !== "undefined" && chrome.storage) {
      await chrome.storage.sync.set({ sites: updatedSites });
    }
    setSites(updatedSites);
    setSite("");
    setWaifuMessage("Added to the blocklist! No distractions allowed! 💢");
  }

  async function removeSite(index) {
    const updatedSites = sites.filter((_, i) => i !== index);

    if (typeof chrome !== "undefined" && chrome.storage) {
      await chrome.storage.sync.set({ sites: updatedSites });
    }
    setSites(updatedSites);
    setWaifuMessage("Removed! Don't slack off too much though... *pouts*");
  }

  // --- Helper Functions ---
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  const toggleTimer = () => {
    setIsRunning(!isRunning);
    if (!isRunning) {
      setWaifuMessage(isBreak ? "Enjoy your rest! 💕" : "Focus mode activated! You've got this! 💪");
    } else {
      setWaifuMessage("Eh? Why did you stop? Don't give up mid-way! 🥺");
    }
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsBreak(false);
    setTimeLeft(25 * 60);
    setWaifuMessage("Timer reset! Fresh start, let's go! ✨");
  };

  // --- Weeb Style Theme Object ---
  const theme = {
    container: {
      padding: "20px",
      width: "320px",
      fontFamily: "'Segoe UI', Roboto, sans-serif",
      backgroundColor: "#1e1e2e", // Dark Pastel Anime UI style
      color: "#cdd6f4",
      borderRadius: "16px",
      boxShadow: "0 8px 24px rgba(255, 105, 180, 0.2)",
      border: "2px solid #ff79c6",
    },
    header: {
      textAlign: "center",
      color: "#ff79c6",
      margin: "0 0 10px 0",
      fontSize: "1.6rem",
      textShadow: "0 0 8px rgba(255, 121, 198, 0.6)",
    },
    waifuBox: {
      backgroundColor: "#2a2b3d",
      borderRadius: "12px",
      padding: "10px 12px",
      marginBottom: "20px",
      borderLeft: "4px solid #89b4fa",
      fontSize: "0.9rem",
      color: "#a6e3a1",
      fontStyle: "italic",
      textAlign: "center",
    },
    timerContainer: {
      textAlign: "center",
      backgroundColor: "#252636",
      borderRadius: "12px",
      padding: "15px",
      marginBottom: "20px",
      border: "1px dashed #ff79c6",
    },
    timerDisplay: {
      fontSize: "3rem",
      fontWeight: "bold",
      color: isBreak ? "#a6e3a1" : "#ff79c6",
      margin: "5px 0",
      fontFamily: "monospace",
    },
    timerLabel: {
      fontSize: "0.85rem",
      textTransform: "uppercase",
      letterSpacing: "2px",
      color: "#b4befe",
    },
    btn: {
      backgroundColor: "#ff79c6",
      color: "#1e1e2e",
      border: "none",
      padding: "8px 14px",
      borderRadius: "8px",
      fontWeight: "bold",
      cursor: "pointer",
      margin: "0 5px",
      transition: "all 0.2s ease",
    },
    btnSecondary: {
      backgroundColor: "#45475a",
      color: "#cdd6f4",
      border: "none",
      padding: "8px 14px",
      borderRadius: "8px",
      cursor: "pointer",
      margin: "0 5px",
    },
    input: {
      backgroundColor: "#313244",
      border: "1px solid #45475a",
      padding: "8px 12px",
      borderRadius: "8px",
      color: "#cdd6f4",
      width: "160px",
      outline: "none",
    },
    list: {
      listStyleType: "none",
      padding: "0",
      maxHeight: "120px",
      overflowY: "auto",
    },
    listItem: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      backgroundColor: "#252636",
      padding: "6px 12px",
      borderRadius: "6px",
      marginBottom: "6px",
      fontSize: "0.9rem",
      border: "1px solid #313244",
    },
    deleteBtn: {
      background: "none",
      border: "none",
      color: "#f38ba8",
      cursor: "pointer",
      fontWeight: "bold",
      fontSize: "1rem",
    }
  };

  return (
    <div style={theme.container}>
      <h2 style={theme.header}>🌸 Focus-chan v1.0</h2>

      {/* Waifu Bubble Counterpart */}
      <div style={theme.waifuBox}>
        {waifuMessage}
      </div>

      {/* Pomodoro Timer Section */}
      <div style={theme.timerContainer}>
        <div style={theme.timerLabel}>{isBreak ? "🌸 Break Time 🌸" : "⚡ Focus Session ⚡"}</div>
        <div style={theme.timerDisplay}>{formatTime(timeLeft)}</div>
        <div>
          <button style={theme.btn} onClick={toggleTimer}>
            {isRunning ? "Pause" : "Start"}
          </button>
          <button style={theme.btnSecondary} onClick={resetTimer}>
            Reset
          </button>
        </div>
      </div>

      <hr style={{ border: "0", borderTop: "1px solid #45475a", margin: "15px 0" }} />

      {/* Blocklist Section */}
      <h3 style={{ fontSize: "1rem", color: "#b4befe", margin: "0 0 10px 0" }}>💢 Banned Domains</h3>
      <div style={{ display: "flex", gap: "8px", marginBottom: "10px" }}>
        <input
          style={theme.input}
          value={site}
          onChange={(e) => setSite(e.target.value)}
          placeholder="e.g., youtube.com"
          onKeyDown={(e) => e.key === 'Enter' && addSite()}
        />
        <button style={{ ...theme.btn, flexGrow: 1 }} onClick={addSite}>
          Block
        </button>
      </div>

      <ul style={theme.list}>
        {sites.map((siteName, index) => (
          <li key={index} style={theme.listItem}>
            <span>🏮 {siteName}</span>
            <button style={theme.deleteBtn} onClick={() => removeSite(index)}>
              ×
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;