const adviceId = document.getElementById("adviceId");
const adviceText = document.getElementById("adviceText");
const getAdviceBtn = document.getElementById("getAdviceBtn");

async function fetchAdvice() {
  getAdviceBtn.disabled = true;
  getAdviceBtn.textContent = "Loading...";

  try {
    const apiUrl = ["https://dummyjson", ".com/quotes/random"].join("");
    const response = await fetch(apiUrl);
    const data = await response.json();

    adviceId.textContent = "QUOTE #" + data.id + " — " + data.author.toUpperCase();
    adviceText.textContent = `"${data.quote}"`;
  } catch (error) {
    adviceText.textContent = "Could not fetch quote. Check your internet connection.";
  } finally {
    getAdviceBtn.disabled = false;
    getAdviceBtn.textContent = "Get New Advice";
  }
}

getAdviceBtn.addEventListener("click", fetchAdvice);

// Load one quote automatically when the page opens
fetchAdvice();