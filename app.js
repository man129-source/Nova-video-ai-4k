
document.addEventListener("DOMContentLoaded", () => {
  const promptInput = document.getElementById("prompt");
  const output = document.getElementById("output");
  const enhanceBtn = document.getElementById("enhance");
  const buildBtn = document.getElementById("build");
  const copyBtn = document.getElementById("copy");

  if (enhanceBtn) {
    enhanceBtn.addEventListener("click", () => {
      if (!promptInput || !promptInput.value.trim()) {
        alert("Enter a video idea first!");
        return;
      }

      promptInput.value =
        promptInput.value.trim() +
        ", cinematic 4K quality, detailed visuals, smooth motion, professional lighting";
    });
  }

  if (buildBtn) {
    buildBtn.addEventListener("click", () => {
      if (!promptInput || !promptInput.value.trim()) {
        alert("Enter a video idea first!");
        return;
      }

      const result =
        "Create a cinematic 4K video:\n\n" +
        promptInput.value.trim() +
        "\n\nQuality: 4K UHD\nStyle: Cinematic\nMotion: Smooth\nLighting: Professional";

      if (output) {
        output.value = result;
        output.textContent = result;
      } else {
        alert(result);
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const text = output?.value || output?.textContent || "";

      if (!text.trim()) {
        alert("Generate a prompt first!");
        return;
      }

      try {
        await navigator.clipboard.writeText(text);
        alert("Prompt copied!");
      } catch {
        alert("Copy is unavailable. Please select and copy the text manually.");
      }
    });
  }
});
