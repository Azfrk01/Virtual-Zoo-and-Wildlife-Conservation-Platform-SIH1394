(() => {
    if (document.getElementById("wildlifeChatWidget")) return;

    const topics = [
        [["tiger"], "Tigers are solitary predators. They face habitat loss, poaching and human conflict. Protecting connected forests, prey and wildlife corridors helps them."],
        [["elephant"], "Elephants are intelligent social mammals that disperse seeds and shape ecosystems. Habitat loss, poaching and human-elephant conflict threaten them."],
        [["lion"], "Lions are social cats living in prides. They face habitat loss, prey decline and conflict with people. Lions are classified as Vulnerable."],
        [["panda"], "Giant pandas mainly eat bamboo and live in mountain forests in China. They are classified as Vulnerable. Habitat protection and forest connectivity are important."],
        [["red panda"], "Red pandas inhabit mountain forests of the Himalayas and Asia. They are Endangered, with habitat fragmentation and poaching among their threats."],
        [["snow leopard"], "Snow leopards live in high mountain areas of Central and South Asia. They are Vulnerable. Conservation includes protecting habitats, prey and supporting local communities."],
        [["vaquita"], "The vaquita is a critically endangered porpoise found in the northern Gulf of California. Bycatch in fishing nets is its major threat."],
        [["rhino", "rhinoceros"], "Rhinos face poaching, habitat loss and small population risks. Habitat protection, monitoring and anti-poaching measures are important."],
        [["whale"], "Blue whales are the largest animals known to have lived on Earth. They feed mainly on krill. Ship strikes, entanglement and ocean changes threaten marine mammals."],
        [["turtle"], "Sea turtles face fishing bycatch, plastic pollution, coastal development, egg collection and climate change. Protect nesting beaches and reduce ocean waste."],
        [["dodo"], "The dodo was a flightless bird from Mauritius, extinct by the late 17th century. Human activity, habitat disruption and introduced animals contributed to its extinction."],
        [["mammoth"], "Woolly mammoths were Ice Age relatives of elephants. Climate changes, hunting and other pressures contributed to the extinction of different populations."],
        [["thylacine", "tasmanian tiger"], "The thylacine was a carnivorous marsupial. The last known captive animal died in 1936. Hunting and other pressures contributed to its extinction."],
        [["extinction", "extinct"], "Extinction means a species has no living individuals remaining. Causes include habitat loss, hunting, invasive species, pollution, disease and climate change."],
        [["endangered"], "An endangered species faces a very high risk of extinction in the wild. The IUCN threatened categories are Vulnerable, Endangered and Critically Endangered."],
        [["climate", "global warming"], "Climate change alters temperature, rainfall, habitats, food supplies and migration patterns. Protecting connected habitats can improve wildlife resilience."],
        [["poaching", "illegal hunting"], "Poaching is illegal hunting or capture of wildlife. Law enforcement, community conservation and reducing illegal wildlife demand help protect species."],
        [["deforestation", "habitat loss"], "Habitat loss happens when natural environments are destroyed, degraded or fragmented. Agriculture, roads and urban development are major causes."],
        [["pollution", "plastic"], "Pollution harms wildlife through ingestion, entanglement, poisoning and habitat damage. Reduce plastic use, dispose of waste properly and keep waterways clean."],
        [["invasive"], "Invasive species can harm native wildlife by predation, competition or disease. Preventing introductions and early control are important."],
        [["biodiversity"], "Biodiversity is the variety of life at genetic, species and ecosystem levels. It supports food webs, pollination, soil health and ecosystem resilience."],
        [["habitat", "ecosystem"], "A habitat is where an organism lives and finds food, water, shelter and breeding conditions. Healthy connected habitats support species survival."],
        [["food chain", "food web"], "Food chains show energy transfer through feeding. Food webs connect many food chains, so changes to one species can affect other organisms."],
        [["iucn", "red list"], "The IUCN Red List assesses extinction risk. Categories include Least Concern, Near Threatened, Vulnerable, Endangered, Critically Endangered, Extinct in the Wild and Extinct, as well as Data Deficient and Not Evaluated."],
        [["help wildlife", "save animals", "protect animals", "what can i do"], "Help wildlife by reducing plastic, choosing sustainable products, planting native species, respecting animals from a distance, supporting reputable conservation groups and spreading awareness."],
        [["hello", "hi", "hey"], "Hello! I'm WildSphere's Wildlife Assistant. Ask me about animals, habitats, endangered species, extinction or conservation."],
        [["thank"], "You're welcome! Keep learning and help protect wildlife and its habitats."]
    ];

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
    #wcForm{display:flex;gap:8px;padding:10px;border-top:1px solid #ffffff15}
    #wcInput{flex:1;min-width:0;background:#ffffff0a;color:white;border:1px solid #ffffff25;border-radius:10px;padding:10px;font-size:13px}
    #wcSend{background:#b7d3a5;color:#102016;padding:0 12px;border-radius:10px;font-weight:700}
    .wcQuick{font-size:11px;color:#b7d3a5;border:1px solid #b7d3a533;border-radius:20px;padding:6px 9px}
    @media(max-width:480px){#wildlifeChatWidget{right:10px;bottom:10px}#wildlifeChatPanel{bottom:66px}}
    `;
    document.head.appendChild(css);

    const widget = document.createElement("div");
    widget.id = "wildlifeChatWidget";
    widget.innerHTML = `
        <button id="wildlifeChatToggle" title="Wildlife Assistant" aria-label="Open wildlife assistant">🐾</button>
        <div id="wildlifeChatPanel" role="dialog" aria-label="Wildlife assistant">
            <div id="wcHeader"><span>WildSphere Assistant</span><button id="wcClose" aria-label="Close chat">×</button></div>
            <div id="wcMessages" aria-live="polite"></div>
            <div style="display:flex;flex-wrap:wrap;gap:5px;padding:0 10px 8px">
                <button class="wcQuick" data-q="Tell me about endangered species">Endangered</button>
                <button class="wcQuick" data-q="How can I help wildlife?">Help wildlife</button>
                <button class="wcQuick" data-q="What causes extinction?">Extinction</button>
            </div>
            <form id="wcForm"><input id="wcInput" maxlength="500" placeholder="Ask about wildlife..." autocomplete="off"><button id="wcSend">Send</button></form>
        </div>`;
    document.body.appendChild(widget);

    const panel = document.getElementById("wildlifeChatPanel");
    const messages = document.getElementById("wcMessages");
    const input = document.getElementById("wcInput");

    function addMessage(text, user) {
        const div = document.createElement("div");
        div.className = "wcMsg " + (user ? "wcUser" : "wcBot");
        div.textContent = text;
        messages.appendChild(div);
        messages.scrollTop = messages.scrollHeight;
    }

    function getAnswer(question) {
        const q = question.toLowerCase();
        for (const [keywords, answer] of topics) {
            if (keywords.some(word => q.includes(word))) return answer;
        }
        return "I can answer questions about wildlife, animals, habitats, endangered species, extinction, biodiversity, pollution, climate change, poaching and conservation. Try asking about a specific animal or conservation topic.";
    }

    function send(text) {
        text = text.trim();
        if (!text) return;
        addMessage(text, true);
        addMessage(getAnswer(text), false);
    }

    document.getElementById("wildlifeChatToggle").onclick = () => {
        panel.classList.toggle("open");
        if (panel.classList.contains("open")) input.focus();
    };
    document.getElementById("wcClose").onclick = () => panel.classList.remove("open");
    document.getElementById("wcForm").onsubmit = event => {
        event.preventDefault();
        send(input.value);
        input.value = "";
        input.focus();
    };
    widget.querySelectorAll(".wcQuick").forEach(btn => {
        btn.onclick = () => send(btn.dataset.q);
    });

    addMessage("Welcome to WildSphere! Ask me about animals, habitats, endangered species, extinction or conservation.", false);
})();
