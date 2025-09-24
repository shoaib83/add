export default function Home() {
  return (
    <main style={{ fontFamily: "Arial, sans-serif", minHeight: "100vh", background: "linear-gradient(white, lightblue)", color: "black", textAlign: "center", padding: "50px" }}>
      <h1>Shoaib AI</h1>
      <p>
        Shoaib AI is a simple artificial intelligence project designed to 
        showcase the power of Next.js 15 with minimal code.
      </p>
      <section style={{ marginTop: "30px" }}>
        <h2>Features</h2>
        <ul style={{ listStyle: "none", padding: 0 }}>
          <li>⚡ Fast and lightweight</li>
          <li>🎨 Dual theme: White & Blue</li>
          <li>🧠 Smart AI concepts</li>
        </ul>
      </section>
    </main>
  );
}
