// Contact form handling (no backend)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    if (!name || !email || !message) {
      status.style.color = "crimson";
      status.textContent = "Please fill out all fields.";
      return;
    }

    // Simple email pattern
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      status.style.color = "crimson";
      status.textContent = "Please enter a valid email address.";
      return;
    }

    // Show demo success message (no actual send)
    status.style.color = "green";
    status.textContent = "Thanks — your message is ready. (Demo only)";
    form.reset();
  });

  // Quotes
  const quoteText = document.getElementById("quoteText");
  const quoteAuthor = document.getElementById("quoteAuthor");
  const newQuoteBtn = document.getElementById("newQuote");

  // Local fallback quotes to use when the public API is unreachable
  const fallbackQuotes = [
    {
      content:
        "You may not control all the events that happen to you, but you can decide not to be reduced by them.",
      author: "Maya Angelou",
    },
    {
      content:
        "The human spirit is stronger than anything that can happen to it.",
      author: "C.C. Scott",
    },
    {
      content: "Once you choose hope, anything’s possible.",
      author: "Christopher Reeve",
    },
    {
      content:
        "Hope is being able to see that there is light despite all of the darkness.",
      author: "Desmond Tutu",
    },
    {
      content: "Keep your face to the sunshine and you cannot see a shadow.",
      author: "Helen Keller",
    },
  ];

  function getRandomFallback() {
    return fallbackQuotes[Math.floor(Math.random() * fallbackQuotes.length)];
  }

  async function fetchQuote() {
    // Try the public API first, but give up quickly if it fails (network/DNS issues).
    const controller = new AbortController();
    const timeoutMs = 7000;
    const timeout = setTimeout(() => controller.abort(), timeoutMs);

    try {
      const res = await fetch("https://api.quotable.io/random", {
        signal: controller.signal,
      });
      clearTimeout(timeout);
      if (res.ok) {
        const data = await res.json();
        quoteText.textContent = `"${data.content}"`;
        quoteAuthor.textContent = data.author ? `— ${data.author}` : "";
        return;
      }
    } catch (err) {
      // network error or aborted - fall through to local fallback
    } finally {
      clearTimeout(timeout);
    }

    // Fallback when API is not reachable
    const fb = getRandomFallback();
    quoteText.textContent = `"${fb.content}"`;
    quoteAuthor.textContent = fb.author ? `— ${fb.author}` : "";
  }

  newQuoteBtn.addEventListener("click", fetchQuote);

  // Initial load + periodic refresh
  fetchQuote();
  setInterval(fetchQuote, 30000); // new quote every 30s
});
