async function sendMessage() {
  const input = document.getElementById("user-input");
  const message = input.value;
  if (!message) return;

  const chatBox = document.getElementById("chat-messages");
  chatBox.innerHTML += `<p><b>You:</b> ${message}</p>`;

  input.value = "";

  const response = await fetch("/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message })
  });

  const data = await response.json();
  chatBox.innerHTML += `<p><b>AI:</b> ${data.reply}</p>`;
  chatBox.scrollTop = chatBox.scrollHeight;
}
