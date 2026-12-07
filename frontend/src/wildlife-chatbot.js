(() => {
    if (document.getElementById("wildlifeChatWidget")) return;

    const css = document.createElement("style");
    css.textContent = `
    #wildlifeChatWidget{position:fixed;right:18px;bottom:18px;z-index:99999;font-family:inherit}
    #wildlifeChatToggle{width:58px;height:58px;border-radius:50%;background:#182c1e;color:#b7d3a5;border:1px solid #b7d3a5;box-shadow:0 6px 25px #0007;font-size:25px;cursor:pointer}
    #wildlifeChatPanel{display:none;position:absolute;right:0;bottom:70px;width:min(360px,calc(100vw - 30px));height:min(500px,calc(100dvh - 100px));background:#0d1b12;border:1px solid #ffffff20;border-radius:18px;overflow:hidden;flex-direction:column;box-shadow:0 15px 45px #0008}
    #wildlifeChatPanel.open{display:flex}
    #wcHeader{padding:14px;background:#182c1e;color:#b7d3a5;font-weight:700;display:flex;justify-content:space-between}
    #wcMessages{padding:12px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:10px}
    .wcMsg{padding:10px 12px;border-radius:12px;font-size:13px;line-height:1.6;white-space:pre-wrap;max-width:92%;overflow-wrap:anywhere}
    .wcBot{background:#ffffff0c;color:#d1d5db;align-self:flex-start}
    .wcUser{background:#b7d3a5;color:#102016;align-self:flex-end}
    .wcError{border:1px solid #d977574d;color:#f3b7a5}
    #wcForm{display:flex;gap:8px;padding:10px;border-top:1px solid #ffffff15}
    #wcInput{flex:1;min-width:0;background:#ffffff0a;color:white;border:1px solid #ffffff25;border-radius:10px;padding:10px;font-size:13px}
    #wcSend{background:#b7d3a5;color:#102016;padding:0 12px;border-radius:10px;font-weight:700}
    #wcSend:disabled{opacity:.55;cursor:wait}
    #wcImageTools{padding:8px 10px;border-top:1px solid #ffffff15;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    #wcImageButton{font-size:12px;color:#b7d3a5;border:1px solid #b7d3a555;border-radius:9px;padding:7px 10px}
    #wcImageStatus{font-size:11px;color:#9ca3af;min-width:0;overflow-wrap:anywhere}
    .wcQuick{font-size:11px;color:#b7d3a5;border:1px solid #b7d3a533;border-radius:20px;padding:6px 9px}
    .wcTyping{opacity:.7;font-style:italic}
    @media(max-width:480px){#wildlifeChatWidget{right:10px;bottom:10px}#wildlifeChatPanel{bottom:66px}}
    `;
    document.head.appendChild(css);

    const widget = document.createElement("div");
    widget.id = "wildlifeChatWidget";
    widget.innerHTML = `
        <button id="wildlifeChatToggle" title="Wildlife Assistant" aria-label="Open wildlife assistant">🐾</button>
        <div id="wildlifeChatPanel" role="dialog" aria-label="Wildlife assistant">
            <div id="wcHeader"><span>WildSphere AI Assistant</span><button id="wcClose" aria-label="Close chat">×</button></div>
            <div id="wcMessages" aria-live="polite"></div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;padding:0 10px 8px">
                <button class="wcQuick" data-q="Tell me about endangered species">Endangered</button>
                <button class="wcQuick" data-q="How can I help wildlife?">Help wildlife</button>
                <button class="wcQuick" data-q="What causes extinction?">Extinction</button>
            </div>
            <div id="wcImageTools">
                <input id="wcImageInput" type="file" accept="image/jpeg,image/png,image/webp" hidden>
                <button id="wcImageButton" type="button">Identify an animal from a photo</button>
                <span id="wcImageStatus" aria-live="polite">JPG, PNG or WebP · max 4 MB</span>
            </div>
            <form id="wcForm"><input id="wcInput" maxlength="2000" placeholder="Ask about wildlife or WildSphere..." autocomplete="off"><button id="wcSend" type="submit">Send</button></form>
        </div>`;
    document.body.appendChild(widget);

    const panel = document.getElementById("wildlifeChatPanel");
    const messagesElement = document.getElementById("wcMessages");
    const input = document.getElementById("wcInput");
    const sendButton = document.getElementById("wcSend");
    const form = document.getElementById("wcForm");
    const imageInput = document.getElementById("wcImageInput");
    const imageButton = document.getElementById("wcImageButton");
    const imageStatus = document.getElementById("wcImageStatus");
    const conversation = [];
    let busy = false;

    function addMessage(text, role, extraClass = "") {
        const div = document.createElement("div");
        div.className = "wcMsg " + (role === "user" ? "wcUser" : "wcBot") + (extraClass ? " " + extraClass : "");
        div.textContent = text;
        messagesElement.appendChild(div);
        messagesElement.scrollTop = messagesElement.scrollHeight;
        return div;
    }

    function getApiBase() {
        return window.API && window.API.base ? window.API.base.replace(/\/$/, "") : "";
    }

    async function send(question) {
        const text = String(question || "").trim();
        if (!text || busy) return;

        const apiBase = getApiBase();
        addMessage(text, "user");
        input.value = "";
        if (!apiBase) {
            addMessage("The WildSphere backend URL is not configured. Please try again later.", "bot", "wcError");
            return;
        }

        busy = true;
        sendButton.disabled = true;
        input.disabled = true;
        const typing = addMessage("Thinking…", "bot", "wcTyping");

        const requestMessages = [...conversation, { role: "user", content: text }].slice(-12);
        try {
            const response = await fetch(apiBase + "/api/chatbot/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: requestMessages })
            });
            let result = {};
            try { result = await response.json(); } catch { /* non-JSON response */ }
            if (!response.ok) {
                throw new Error(result.message || "The AI service is temporarily unavailable. Please try again.");
            }
            const reply = result.reply || result.response;
            if (!reply) throw new Error("The AI assistant returned an empty response.");

            typing.remove();
            conversation.push({ role: "user", content: text }, { role: "assistant", content: reply });
            if (conversation.length > 12) conversation.splice(0, conversation.length - 12);
            addMessage(reply, "bot");
        } catch (error) {
            typing.remove();
            addMessage(error.message || "Unable to reach the AI assistant. Please try again.", "bot", "wcError");
        } finally {
            busy = false;
            sendButton.disabled = false;
            input.disabled = false;
            input.focus();
        }
    }

    document.getElementById("wildlifeChatToggle").onclick = () => {
        panel.classList.toggle("open");
        if (panel.classList.contains("open")) input.focus();
    };
    document.getElementById("wcClose").onclick = () => panel.classList.remove("open");
    imageButton.onclick = () => imageInput.click();
    imageInput.onchange = async () => {
        const file = imageInput.files && imageInput.files[0];
        if (!file) return;
        if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
            imageStatus.textContent = "Please select a JPG, PNG or WebP image.";
            imageInput.value = "";
            return;
        }
        if (file.size > 4 * 1024 * 1024) {
            imageStatus.textContent = "Image must be smaller than 4 MB.";
            imageInput.value = "";
            return;
        }
        if (busy) return;
        busy = true;
        imageButton.disabled = true;
        sendButton.disabled = true;
        input.disabled = true;
        imageStatus.textContent = "Analysing image…";
        const typing = addMessage("Examining the animal in your photo…", "bot", "wcTyping");
        try {
            const dataUrl = await new Promise((resolve, reject) => {
                const reader = new FileReader();
                reader.onload = () => resolve(reader.result);
                reader.onerror = () => reject(new Error("Could not read this image."));
                reader.readAsDataURL(file);
            });
            const imageData = String(dataUrl).split(",")[1];
            const result = await window.API.request("/api/chatbot/identify", {
                method: "POST",
                body: JSON.stringify({ mimeType: file.type, imageData })
            });
            typing.remove();
            addMessage(result.identification || "No identification result was returned.", "bot");
            imageStatus.textContent = "Analysis complete. Results may be uncertain.";
        } catch (error) {
            typing.remove();
            addMessage(error.message || "Image identification failed. Please try again.", "bot", "wcError");
            imageStatus.textContent = "Image analysis failed.";
        } finally {
            busy = false;
            imageButton.disabled = false;
            sendButton.disabled = false;
            input.disabled = false;
            imageInput.value = "";
        }
    };
    form.onsubmit = event => {
        event.preventDefault();
        send(input.value);
    };
    widget.querySelectorAll(".wcQuick").forEach(button => {
        button.onclick = () => send(button.dataset.q);
    });

    addMessage("Welcome to WildSphere. I'm your AI wildlife assistant. Ask me about animals, habitats, conservation, or how to use WildSphere.", "bot");
})();