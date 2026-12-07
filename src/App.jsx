import React from "react"

const linkStyle = { color: "inherit" }

const App = () => {
  return (
    <main
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "system-ui, -apple-system, sans-serif",
        gap: "0.75rem",
        margin: 0,
      }}
    >
      <h1 style={{ margin: 0 }}>Jackson Hanson</h1>
      <a href="https://x.com/JacksonCHanson" target="_blank" rel="noopener noreferrer" style={linkStyle}>
        @JacksonCHanson on X
      </a>
      <a href="https://foredge.com" target="_blank" rel="noopener noreferrer" style={linkStyle}>
        Foredge.com
      </a>
    </main>
  )
}

export default App
