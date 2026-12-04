const chatForm = document.getElementById("chatForm");
const promptInput = document.getElementById("promptInput");
const chatBox = document.getElementById("chatBox");
const sendBtn = document.getElementById("sendBtn");
const clearBtn = document.getElementById("clearBtn");

function addMessage(text, className) {
    const messageDiv = document.createElement("div");
    messageDiv.className = "message " + className;
    messageDiv.textContent = text;
    chatBox.appendChild(messageDiv);
    chatBox.scrollTop = chatBox.scrollHeight;
    return messageDiv;
}

chatForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const prompt = promptInput.value.trim();
    if (!prompt) {
        return;
    }

    addMessage(prompt, "user-message");
    promptInput.value = "";
    sendBtn.disabled = true;

    const loadingDiv = addMessage("Thinking...", "ai-message");

    try {
        const response = await fetch("/api/ai/generate", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({ prompt: prompt })
        });

        const data = await response.json();

        if (!response.ok) {
            loadingDiv.className = "message error-message";
            loadingDiv.textContent = data.message || "Something went wrong.";
        } else {
            loadingDiv.textContent = data.reply;
        }
    } catch (error) {
        loadingDiv.className = "message error-message";
        loadingDiv.textContent = "Could not connect to the server.";
    }

    sendBtn.disabled = false;
    promptInput.focus();
});

clearBtn.addEventListener("click", function () {
    chatBox.innerHTML = "";
    addMessage("Hello! Ask me anything.", "ai-message");
});
