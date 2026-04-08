import { useState } from "react";

export default function Calculator() {
  const [expr, setExpr] = useState("");

  const display = expr || "0";

  function handleInput(val) {
    setExpr((prev) => {
      if (prev === "" && !isNaN(val)) return val;
      return prev + val;
    });
  }

  function handleClear() {
    setExpr("");
  }

  function handleEquals() {
    try {
      const result = eval(expr);
      setExpr(String(result));
    } catch {
      setExpr("");
    }
  }

  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "2rem" }}>
      <div
        style={{
          width: 260,
          border: "1px solid #ddd",
          borderRadius: 12,
          padding: "1.25rem",
          display: "flex",
          flexDirection: "column",
          gap: 10,
        }}
      >
        <input
          readOnly
          value={display}
          style={{
            color: "black",
            textAlign: "right",
            fontSize: 22,
            padding: "10px 14px",
            borderRadius: 8,
            border: "1px solid #ddd",
            background: "#f5f5f5",
            fontWeight: 500,
          }}
        />

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: 8,
          }}
        >
          <button
            onClick={handleClear}
            style={{ gridColumn: "span 2", ...btnStyle }}
          >
            C
          </button>
          <button
            onClick={() => handleInput("E")}
            style={{ ...btnStyle, color: "#185FA5" }}
          >
            E
          </button>
          <button onClick={() => handleInput("/")} style={btnStyle}>
            /
          </button>
          <button onClick={() => handleInput("*")} style={btnStyle}>
            *
          </button>

          <button onClick={() => handleInput("7")} style={btnStyle}>
            7
          </button>
          <button onClick={() => handleInput("8")} style={btnStyle}>
            8
          </button>
          <button onClick={() => handleInput("9")} style={btnStyle}>
            9
          </button>
          <button onClick={() => handleInput("-")} style={btnStyle}>
            -
          </button>

          <button onClick={() => handleInput("4")} style={btnStyle}>
            4
          </button>
          <button onClick={() => handleInput("5")} style={btnStyle}>
            5
          </button>
          <button onClick={() => handleInput("6")} style={btnStyle}>
            6
          </button>
          <button onClick={() => handleInput("+")} style={btnStyle}>
            +
          </button>

          <button onClick={() => handleInput("1")} style={btnStyle}>
            1
          </button>
          <button onClick={() => handleInput("2")} style={btnStyle}>
            2
          </button>
          <button onClick={() => handleInput("3")} style={btnStyle}>
            3
          </button>
          <button
            onClick={handleEquals}
            style={{
              ...btnStyle,
              gridRow: "span 2",
              background: "#929c34",
              color: "#fff",
              border: "none",
            }}
          >
            =
          </button>

          <button
            onClick={() => handleInput("0")}
            style={{ ...btnStyle, gridColumn: "span 2" }}
          >
            0
          </button>
          <button onClick={() => handleInput(".")} style={btnStyle}>
            .
          </button>
        </div>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "12px 0",
  fontSize: 15,
  fontWeight: 500,
  border: "1px solid #ddd",
  borderRadius: 8,
  background: "#746e6e",
  cursor: "pointer",
};
