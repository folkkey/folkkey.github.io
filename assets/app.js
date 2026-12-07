(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("fk-theme");
  if (saved === "dark" || saved === "light") {
    root.setAttribute("data-theme", saved);
  }

  document.addEventListener("DOMContentLoaded", function () {
    const btn = document.getElementById("theme-toggle");
    if (btn) {
      const updateLabel = () => {
        const current = root.getAttribute("data-theme");
        const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const isDark = current ? current === "dark" : sysDark;
        btn.textContent = isDark ? "Light Mode" : "Dark Mode";
        btn.setAttribute("aria-pressed", String(isDark));
      };
      updateLabel();
      btn.addEventListener("click", function () {
        const current = root.getAttribute("data-theme");
        const sysDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
        const isDark = current ? current === "dark" : sysDark;
        const next = isDark ? "light" : "dark";
        root.setAttribute("data-theme", next);
        localStorage.setItem("fk-theme", next);
        updateLabel();
      });
    }

    document.querySelectorAll("pre").forEach(function (pre) {
      const wrapper = document.createElement("div");
      wrapper.className = "code-wrap";
      pre.parentNode.insertBefore(wrapper, pre);
      wrapper.appendChild(pre);

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "copy-btn";
      copyBtn.textContent = "Copy";
      copyBtn.setAttribute("aria-label", "Copy code snippet");
      copyBtn.addEventListener("click", function () {
        const codeEl = pre.querySelector("code") || pre;
        navigator.clipboard.writeText(codeEl.innerText).then(function () {
          copyBtn.textContent = "Copied";
          setTimeout(function () {
            copyBtn.textContent = "Copy";
          }, 1600);
        });
      });
      wrapper.appendChild(copyBtn);
    });
  });
})();
