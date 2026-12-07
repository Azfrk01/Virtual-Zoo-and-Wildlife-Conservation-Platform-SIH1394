(() => {
    if (document.getElementById("wildlifeChatWidget")) return;

    const css = document.createElement("style");
    css.textContent = `
    #wildlifeChatWidget{position:fixed;right:18px;bottom:18px;z-index:99999;font-family:inherit}
    #wildlifeChatToggle{width:60px;height:60px;border-radius:19px;background:linear-gradient(145deg,#203b2a,#102218);color:#d8e7ce;border:1px solid rgba(183,211,165,.58);box-shadow:0 8px 26px rgba(0,0,0,.38),inset 0 1px 0 rgba(255,255,255,.08);display:grid;place-items:center;cursor:pointer;transition:transform .2s ease,box-shadow .2s ease,border-color .2s ease}
    #wildlifeChatToggle:hover{transform:translateY(-3px);border-color:#d9bd72;box-shadow:0 12px 30px rgba(0,0,0,.42),0 0 0 4px rgba(183,211,165,.08)}
    #wildlifeChatToggle:focus-visible{outline:3px solid #d9bd72;outline-offset:4px}
    #wildlifeChatToggle svg{width:29px;height:29px;display:block}
    #wildlifeChatToggle .wc-icon-bubble{fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
    #wildlifeChatToggle .wc-icon-dots{fill:#d9bd72;stroke:none}
    #wildlifeChatPanel{display:none;position:absolute;right:0;bottom:74px;width:min(460px,calc(100vw - 28px));height:min(640px,calc(100dvh - 100px));background:#0d1b12;border:1px solid #ffffff20;border-radius:20px;overflow:hidden;flex-direction:column;box-shadow:0 18px 55px #0009}
    #wildlifeChatPanel.open{display:flex}
    #wcHeader{padding:17px 18px;background:#182c1e;color:#b7d3a5;font-weight:700;display:flex;justify-content:space-between;align-items:center;font-size:15px;min-height:58px}
    #wcMessages{padding:16px;overflow-y:auto;flex:1;display:flex;flex-direction:column;gap:13px;scroll-behavior:smooth}
    .wcMsg{padding:12px 14px;border-radius:14px;font-size:14px;line-height:1.7;white-space:normal;max-width:96%;overflow-wrap:anywhere}
    .wcBot{max-width:100%}
    .wcUser{max-width:88%}
    .wcAnswer h1,.wcAnswer h2,.wcAnswer h3{color:#d5e9c8;font-weight:750;line-height:1.3;margin:13px 0 7px}
    .wcAnswer h1{font-size:20px}.wcAnswer h2{font-size:17px}.wcAnswer h3{font-size:15px}
    .wcAnswer p{margin:6px 0}.wcAnswer ul,.wcAnswer ol{margin:7px 0 9px;padding-left:22px}
    .wcAnswer li{margin:4px 0}.wcAnswer strong{color:#e2f1d8;font-weight:750}
    .wcAnswer code{background:#ffffff12;border-radius:5px;padding:1px 5px;font-size:.92em}
    .wcAnswer blockquote{border-left:3px solid #9dbd89;padding:5px 10px;margin:8px 0;color:#c5d2c1;background:#ffffff08}
    .wcBot{background:#ffffff0c;color:#d1d5db;align-self:flex-start}
    .wcUser{background:#b7d3a5;color:#102016;align-self:flex-end}
    .wcError{border:1px solid #d977574d;color:#f3b7a5}
    #wcForm{display:flex;gap:8px;padding:10px;border-top:1px solid #ffffff15}
    #wcInput{flex:1;min-width:0;background:#ffffff0a;color:white;border:1px solid #ffffff25;border-radius:10px;padding:12px;font-size:14px}
    #wcSend{background:#b7d3a5;color:#102016;padding:0 12px;border-radius:10px;font-weight:700}
    #wcSend:disabled{opacity:.55;cursor:wait}
    #wcImageTools{padding:8px 10px;border-top:1px solid #ffffff15;display:flex;gap:8px;align-items:center;flex-wrap:wrap}
    #wcImageButton{font-size:12px;color:#b7d3a5;border:1px solid #b7d3a555;border-radius:9px;padding:7px 10px}
    #wcImageStatus{font-size:11px;color:#9ca3af;min-width:0;overflow-wrap:anywhere}
    .wcQuick{font-size:11px;color:#b7d3a5;border:1px solid #b7d3a533;border-radius:20px;padding:6px 9px}
    .wcTyping{opacity:.7;font-style:italic}
    @media(max-width:480px){#wildlifeChatWidget{right:10px;bottom:10px}#wildlifeChatPanel{right:-2px;bottom:66px;width:calc(100vw - 16px);height:min(76dvh,680px)}}
    `;
    document.head.appendChild(css);

    const widget = document.createElement("div");
    widget.id = "wildlifeChatWidget";
    widget.innerHTML = `
        <button id="wildlifeChatToggle" type="button" title="WildSphere AI Assistant" aria-label="Open WildSphere AI Assistant">
            <svg viewBox="0 0 32 32" role="img" aria-hidden="true" focusable="false">
                <path class="wc-icon-bubble" d="M7.2 6.5h17.6a3.7 3.7 0 0 1 3.7 3.7v9.1a3.7 3.7 0 0 1-3.7 3.7h-8.2l-6.2 4v-4H7.2a3.7 3.7 0 0 1-3.7-3.7v-9.1a3.7 3.7 0 0 1 3.7-3.7Z"/>
                <circle class="wc-icon-dots" cx="11" cy="14.8" r="1.5"/>
                <circle class="wc-icon-dots" cx="16" cy="14.8" r="1.5"/>
                <circle class="wc-icon-dots" cx="21" cy="14.8" r="1.5"/>
            </svg>
        </button>
        <div id="wildlifeChatPanel" role="dialog" aria-label="Wildlife assistant">
            <div id="wcHeader"><span>WildSphere AI Assistant</span><div style="display:flex;align-items:center;gap:12px"><button id="wcNewChat" type="button" title="Start a new conversation" style="font-size:11px;border:1px solid #b7d3a555;border-radius:8px;padding:6px 8px">New chat</button><button id="wcClose" aria-label="Close chat">×</button></div></div>
            <div id="wcMessages" aria-live="polite"></div>
            <div style="padding:0 10px 8px;display:flex;align-items:center;gap:8px">
                <label for="wcMode" style="font-size:11px;color:#aab7a2">Assistant mode</label>
                <select id="wcMode" aria-label="Choose assistant mode" style="flex:1;min-width:0;background:#1b2920;color:#e5eee1;border:1px solid #ffffff25;border-radius:8px;padding:7px;font-size:12px">
                    <option value="expert">Wildlife Expert</option>
                    <option value="animal-facts">Animal Facts</option>
                    <option value="conservation">Conservation Advisor</option>
                    <option value="emergency">Wildlife Emergency</option>
                    <option value="education">Educational Guide</option>
                </select>
            </div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;padding:0 10px 8px">
                <button class="wcQuick" data-q="Tell me about endangered species">Endangered</button>
                <button class="wcQuick" data-q="How can I help wildlife?">Help wildlife</button>
                <button class="wcQuick" data-q="What causes extinction?">Extinction</button>
                <button class="wcQuick" data-q="/research Bengal tiger">Research species</button>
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
    const modeSelect = document.getElementById("wcMode");
    const sendButton = document.getElementById("wcSend");
    const form = document.getElementById("wcForm");
    const imageInput = document.getElementById("wcImageInput");
    const imageButton = document.getElementById("wcImageButton");
    const imageStatus = document.getElementById("wcImageStatus");
    const conversation = [];
    let busy = false;

    function escapeHtml(value) {
        return String(value).replace(/[&<>"']/g, character => ({
            "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
        })[character]);
    }

    // Render a small, safe Markdown subset. Model output is escaped before formatting,
    // so generated HTML/scripts cannot execute inside the chat widget.
    function renderMarkdown(markdown) {
        const lines = escapeHtml(markdown).replace(/\r/g, "").split("\n");
        const output = [];
        let listType = null;
        const closeList = () => {
            if (listType) { output.push(listType === "ol" ? "</ol>" : "</ul>"); listType = null; }
        };
        const inline = value => value
            .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
            .replace(/__(.+?)__/g, "<strong>$1</strong>")
            .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>")
            .replace(/`([^`]+)`/g, "<code>$1</code>");
        for (const rawLine of lines) {
            const line = rawLine.trim();
            if (!line) { closeList(); continue; }
            const heading = line.match(/^(#{1,3})\s+(.+)$/);
            if (heading) {
                closeList();
                const level = heading[1].length;
                output.push("<h" + level + ">" + inline(heading[2]) + "</h" + level + ">");
                continue;
            }
            const bullet = line.match(/^[-*•]\s+(.+)$/);
            const numbered = line.match(/^\d+[.)]\s+(.+)$/);
            if (bullet || numbered) {
                const wanted = bullet ? "ul" : "ol";
                if (listType !== wanted) { closeList(); output.push("<" + wanted + ">"); listType = wanted; }
                output.push("<li>" + inline((bullet || numbered)[1]) + "</li>");
                continue;
            }
            if (line.startsWith("&gt; ")) {
                closeList(); output.push("<blockquote>" + inline(line.slice(5)) + "</blockquote>"); continue;
            }
            closeList();
            output.push("<p>" + inline(line) + "</p>");
        }
        closeList();
        return output.join("");
    }

    function addMessage(text, role, extraClass = "") {
        const div = document.createElement("div");
        div.className = "wcMsg " + (role === "user" ? "wcUser" : "wcBot") + (extraClass ? " " + extraClass : "");
        if (role === "user") div.textContent = text;
        else {
            const content = document.createElement("div");
            content.className = "wcAnswer";
            content.innerHTML = renderMarkdown(text);
            div.appendChild(content);
        }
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

        const researchMatch = text.match(/^\/research\s+(.+)$/i);
        if (researchMatch) {
            busy = true;
            sendButton.disabled = true;
            input.disabled = true;
            const typing = addMessage("Checking iNaturalist and GBIF taxonomy records…", "bot", "wcTyping");
            try {
                const response = await fetch(apiBase + "/api/wildlife/research?q=" + encodeURIComponent(researchMatch[1]), {
                    headers: { "Accept": "application/json" }
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || "Wildlife research lookup failed.");
                const inat = (data.inaturalist?.results || []).map(item =>
                    "- **" + (item.preferredCommonName || item.name || "Taxon") + "** — " +
                    (item.name || "Scientific name unavailable") + " (" + (item.rank || "rank unavailable") + ")" +
                    (item.sourceUrl ? " · Source: " + item.sourceUrl : "")
                );
                const gbif = data.gbif?.result || {};
                const gbifText = gbif.scientificName
                    ? "**GBIF match:** " + gbif.scientificName + " (" + (gbif.rank || "rank unavailable") + ")" +
                      "; match type: " + (gbif.matchType || "not specified") +
                      "; confidence: " + (gbif.confidence ?? "not provided") + "/100" +
                      (gbif.sourceUrl ? " · Source: " + gbif.sourceUrl : "")
                    : "**GBIF:** No confident name match returned.";
                const occurrence = data.occurrenceSummary || {};
                const countryRows = (occurrence.topCountriesByRecordCount || []).map(item =>
                    "- " + (item.code || "Unknown country") + ": " + Number(item.records || 0).toLocaleString() + " records"
                );
                const occurrenceText = occurrence.totalOccurrenceRecords !== undefined
                    ? "**Indexed occurrence records:** " + Number(occurrence.totalOccurrenceRecords).toLocaleString() +
                      (countryRows.length ? "\n\n**Countries with the most indexed records:**\n" + countryRows.join("\n") : "") +
                      (occurrence.sourceUrl ? "\n\nSource: " + occurrence.sourceUrl : "") +
                      "\n\n> These are biodiversity occurrence records, not the number of animals alive or a population estimate."
                    : (occurrence.message || "Occurrence summary is not available for this taxonomic match.");
                const reply = "# 🔎 Species research: " + data.query +
                    "\n\n## iNaturalist taxonomy matches\n" +
                    (inat.length ? inat.join("\n") : "No iNaturalist taxon matches returned.") +
                    "\n\n## GBIF taxonomy match\n" + gbifText +
                    "\n\n## GBIF occurrence records\n" + occurrenceText +
                    "\n\n> **Data scope:** " + data.notice +
                    "\n\n**Retrieved:** " + new Date(data.retrievedAt).toLocaleString();
                typing.remove();
                addMessage(reply, "bot");
                conversation.push({ role: "user", content: text }, { role: "assistant", content: reply });
                if (conversation.length > 12) conversation.splice(0, conversation.length - 12);
            } catch (error) {
                typing.remove();
                addMessage(error.message || "Research lookup failed.", "bot", "wcError");
            } finally {
                busy = false;
                sendButton.disabled = false;
                input.disabled = false;
                input.focus();
            }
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
                body: JSON.stringify({ messages: requestMessages, mode: modeSelect.value })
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
    document.getElementById("wcNewChat").onclick = () => {
        if (busy) return;
        conversation.length = 0;
        messagesElement.replaceChildren();
        addMessage("New conversation started. Ask me about any animal, habitat, conservation topic, or WildSphere feature.", "bot");
        input.value = "";
        input.focus();
    };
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
            const identification = result.identification || "No identification result was returned.";
            conversation.push(
                { role: "user", content: "Please identify the animal in the uploaded image." },
                { role: "assistant", content: identification }
            );
            if (conversation.length > 12) conversation.splice(0, conversation.length - 12);
            addMessage(identification, "bot");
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