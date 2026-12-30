import { useState } from "react";

function App() {
  const [url, setUrl] = useState("");
  const [shortUrl, setShortUrl] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setShortUrl("");
    try {
      const res = await fetch("/api/linkModifier", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ url }),
      });
      if (!res.ok) throw new Error();
      const data = await res.json();
      setShortUrl(data.shortUrl);
    } catch {
      setError("Could not shorten that link");
    }
  }

  return (
    < main>
      < h1>Trimmr< /h1>
      < form onSubmit={handleSubmit}>
        < input
          type="url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          placeholder="https://example.com"
          required
        />
        < button type="submit">Shorten< /button>
      < /form>
      {shortUrl && < p>< a href={shortUrl} target="_blank">{shortUrl}< /a>< /p>}
      {error && < p>{error}< /p>}
    < /main>
  );
}

export default App;