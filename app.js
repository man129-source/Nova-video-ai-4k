
document.addEventListener("DOMContentLoaded", () => {
  const prompt = document.getElementById("prompt");
  const output = document.getElementById("output");
  const result = document.getElementById("result");
  const message = document.getElementById("message");

  document.getElementById("enhance").onclick = () => {
    if (!prompt.value.trim()) {
      alert("Enter a video idea first!");
      return;
    }

    prompt.value +=
      ", cinematic lighting, smooth motion, detailed visuals";
  };

  document.getElementById("build").onclick = () => {
    if (!prompt.value.trim()) {
      alert("Enter a video idea first!");
      return;
    }

    result.textContent =
      "Create a high-quality AI video:\n\n" +
      prompt.value.trim() +
      "\n\nStyle: " + document.getElementById("style").value +
      "\nAspect Ratio: " + document.getElementById("ratio").value +
      "\nDuration: " + document.getElementById("duration").value +
      "\nCamera: " + document.getElementById("camera").value +
      "\nQuality: 4K UHD\nMotion: Smooth";

    output.classList.remove("hidden");
    output.scrollIntoView({ behavior: "smooth" });
    message.textContent = "Your prompt is ready!";
  };

  document.getElementById("copy").onclick = async () => {
    try {
      await navigator.clipboard.writeText(result.textContent);
      message.textContent = "Prompt copied!";
    } catch {
      message.textContent = "Please copy the prompt manually.";
    }
  };
});
