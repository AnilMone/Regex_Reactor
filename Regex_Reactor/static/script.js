const regexPattern = document.getElementById("regexPattern");
const testString = document.getElementById("testString");

const submitBtn = document.getElementById("submitBtn");
const clearBtn = document.getElementById("clearBtn");

const errorBox = document.getElementById("errorBox");
const countBadge = document.getElementById("countBadge");

const matchesList = document.getElementById("matchesList");
const emptyState = document.getElementById("emptyState");

const highlightBox = document.getElementById("highlightBox");

const tabs = document.querySelectorAll(".tab");
const tabMatches = document.getElementById("tab-matches");
const tabHighlight = document.getElementById("tab-highlight");

function escapeHtml(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function showError(msg) {
  errorBox.textContent = msg;
  errorBox.classList.remove("hidden");
}

function hideError() {
  errorBox.textContent = "";
  errorBox.classList.add("hidden");
}

function setCount(count) {
  countBadge.textContent = `${count} ${count === 1 ? "match" : "matches"}`;
}

function renderMatches(matches) {
  matchesList.innerHTML = "";

  if (!matches || matches.length === 0) {
    matchesList.classList.add("hidden");
    emptyState.classList.remove("hidden");
    return;
  }

  emptyState.classList.add("hidden");
  matchesList.classList.remove("hidden");

  matches.forEach((m, idx) => {
    const item = document.createElement("div");
    item.className = "listItem";

    const left = document.createElement("div");
    left.className = "listLeft";

    const title = document.createElement("div");
    title.className = "matchText";
    title.textContent = m.match;

    const meta = document.createElement("div");
    meta.className = "meta";
    meta.textContent = `#${idx + 1}  |  start: ${m.start}  end: ${m.end}`;

    left.appendChild(title);
    left.appendChild(meta);

    const copyBtn = document.createElement("button");
    copyBtn.className = "copyBtn";
    copyBtn.textContent = "Copy";
    copyBtn.addEventListener("click", async () => {
      await navigator.clipboard.writeText(m.match);
      copyBtn.textContent = "Copied";
      setTimeout(() => (copyBtn.textContent = "Copy"), 800);
    });

    item.appendChild(left);
    item.appendChild(copyBtn);

    matchesList.appendChild(item);
  });
}

function renderHighlightPreview(text, matches) {
  if (!matches || matches.length === 0) {
    highlightBox.textContent = "No matches found to highlight.";
    return;
  }

  const sorted = [...matches].sort((a, b) => a.start - b.start);

  let out = "";
  let cursor = 0;

  for (const m of sorted) {
    const start = m.start;
    const end = m.end;

    if (start < cursor) continue;

    out += escapeHtml(text.slice(cursor, start));
    out += `<mark class="hl">${escapeHtml(text.slice(start, end))}</mark>`;
    cursor = end;
  }

  out += escapeHtml(text.slice(cursor));
  highlightBox.innerHTML = out;
}

async function runMatch() {
  hideError();

  const payload = {
    regex_pattern: regexPattern.value,
    test_string: testString.value,
  };

  try {
    const res = await fetch("/match", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await res.json();

    if (!data.ok) {
      setCount(0);
      renderMatches([]);
      highlightBox.textContent = "No preview yet.";
      showError(data.error || "Something went wrong.");
      return;
    }

    setCount(data.count || 0);
    renderMatches(data.matches || []);
    renderHighlightPreview(payload.test_string, data.matches || []);
  } catch {
    showError("Server error. Please try again.");
  }
}

function clearAll() {
  regexPattern.value = "";
  testString.value = "";

  hideError();
  setCount(0);

  matchesList.innerHTML = "";
  matchesList.classList.add("hidden");

  emptyState.classList.remove("hidden");
  highlightBox.textContent = "No preview yet.";
}

submitBtn.addEventListener("click", (e) => {
  e.preventDefault();
  runMatch();
});

clearBtn.addEventListener("click", (e) => {
  e.preventDefault();
  clearAll();
});

tabs.forEach((t) => {
  t.addEventListener("click", () => {
    tabs.forEach((x) => x.classList.remove("active"));
    t.classList.add("active");

    const tab = t.dataset.tab;

    if (tab === "matches") {
      tabMatches.classList.remove("hidden");
      tabHighlight.classList.add("hidden");
    } else {
      tabHighlight.classList.remove("hidden");
      tabMatches.classList.add("hidden");
    }
  });
});
