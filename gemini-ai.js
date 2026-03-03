// ================================================================
// Smart Shetkari – Gemini AI Engine (gemini-ai.js)
// ================================================================
// Handles: API Key Modal, Site-wide Chat Widget, callGeminiAI()
// Page-specific: AI Advisor, Water Advisor, Fertilizer Calculator,
//                Crop Chat
// ================================================================

// ── API KEY MANAGEMENT ──────────────────────────────────────────
const SS_DEFAULT_KEY = 'AIzaSyBIaGwoL7Ob26g6vwK-G9-EC-tZkg8FTsI';

function getGeminiKey() {
    // Force use of the built-in key as requested by the user, ignoring any old cached keys
    return SS_DEFAULT_KEY;
}
function setGeminiKey(key) {
    localStorage.setItem('ss_gemini_key', key.trim());
}

// ── CORE GEMINI CALL ────────────────────────────────────────────
async function callGeminiAI(prompt) {
    const key = getGeminiKey();
    if (!key) return null;

    // Inject language preference
    const lang = localStorage.getItem('language') || 'en';
    let langConstraint = '';
    if (lang === 'mr') langConstraint = '\n\nIMPORTANT: You MUST reply entirely in Marathi language.';
    if (lang === 'hi') langConstraint = '\n\nIMPORTANT: You MUST reply entirely in Hindi language.';

    const finalPrompt = prompt + langConstraint;

    try {
        const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{ parts: [{ text: finalPrompt }] }],
                    generationConfig: { temperature: 0.7, maxOutputTokens: 1024 }
                })
            }
        );
        if (!res.ok) {
            const err = await res.json();
            console.error('Gemini error:', err);
            return null;
        }
        const data = await res.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch (e) {
        console.error('Gemini fetch failed:', e);
        return null;
    }
}

// ── VISION GEMINI CALL ──────────────────────────────────────────
async function callGeminiVision(base64ImageObj, prompt) {
    const key = getGeminiKey();
    if (!key) return null;

    // Inject language preference
    const lang = localStorage.getItem('language') || 'en';
    let langConstraint = '';
    if (lang === 'mr') langConstraint = '\n\nIMPORTANT: You MUST reply entirely in Marathi language.';
    if (lang === 'hi') langConstraint = '\n\nIMPORTANT: You MUST reply entirely in Hindi language.';

    const finalPrompt = prompt + langConstraint;

    try {
        const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${key}`,
            {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    contents: [{
                        parts: [
                            { text: finalPrompt },
                            {
                                inlineData: {
                                    mimeType: base64ImageObj.mimeType,
                                    data: base64ImageObj.data
                                }
                            }
                        ]
                    }],
                    generationConfig: { temperature: 0.4, maxOutputTokens: 2048 }
                })
            }
        );
        if (!res.ok) {
            const err = await res.json();
            console.error('Gemini Vision error:', err);
            return null;
        }
        const data = await res.json();
        return data.candidates?.[0]?.content?.parts?.[0]?.text || null;
    } catch (e) {
        console.error('Gemini Vision fetch failed:', e);
        return null;
    }
}

// ── INJECT GLOBAL STYLES ────────────────────────────────────────
(function injectStyles() {
    const css = `
/* API KEY MODAL */
#ss-key-modal-bg {
    position: fixed; inset: 0; background: rgba(0,0,0,0.6);
    z-index: 99999; display: flex; align-items: center; justify-content: center;
    backdrop-filter: blur(6px); animation: ssModalFade .3s ease;
}
@keyframes ssModalFade { from { opacity:0 } to { opacity:1 } }
#ss-key-modal {
    background: white; border-radius: 20px; padding: 40px;
    max-width: 480px; width: 90%; box-shadow: 0 24px 80px rgba(0,0,0,0.25);
    position: relative; border-top: 5px solid #4CAF50;
}
body.dark-mode #ss-key-modal { background: #1e1e2e; color: #e0e0e0; }
#ss-key-modal h2 { font-size: 1.5rem; color: #2E7D32; margin-bottom: 8px; }
#ss-key-modal p  { color: #666; font-size: 0.92rem; line-height: 1.6; margin-bottom: 22px; }
body.dark-mode #ss-key-modal p { color: #aaa; }
#ss-key-input {
    width: 100%; padding: 14px 16px; border: 2px solid #ddd; border-radius: 10px;
    font-size: 0.95rem; font-family: monospace; outline: none; box-sizing: border-box;
    transition: border-color .2s; margin-bottom: 16px;
}
#ss-key-input:focus { border-color: #4CAF50; }
#ss-key-save {
    width: 100%; padding: 15px; background: linear-gradient(135deg,#4CAF50,#2E7D32);
    color: white; border: none; border-radius: 10px; font-size: 1rem; font-weight: 700;
    cursor: pointer; transition: opacity .2s;
}
#ss-key-save:hover { opacity: .9; }
#ss-skip-link {
    display: block; text-align: center; margin-top: 12px; color: #999;
    font-size: 0.85rem; cursor: pointer; text-decoration: underline;
}
#ss-key-status { font-size:0.8rem; margin-top:8px; min-height:18px; }
/* CHAT WIDGET */
#ss-chat-btn {
    position: fixed; bottom: 90px; right: 24px;
    width: 56px; height: 56px; border-radius: 50%;
    background: linear-gradient(135deg, #4CAF50, #2196F3);
    color: white; border: none; font-size: 1.5rem;
    cursor: pointer; box-shadow: 0 6px 20px rgba(76,175,80,.5);
    z-index: 9000; display: flex; align-items: center; justify-content: center;
    transition: transform .2s, box-shadow .2s;
}
#ss-chat-btn:hover { transform: scale(1.1); box-shadow: 0 8px 28px rgba(76,175,80,.6); }
#ss-chat-btn .ss-chat-tooltip {
    position: absolute; right: 66px; background: #333; color: white;
    padding: 6px 12px; border-radius: 8px; font-size: 0.8rem; white-space: nowrap;
    pointer-events: none; opacity: 0; transition: opacity .2s;
}
#ss-chat-btn:hover .ss-chat-tooltip { opacity: 1; }
#ss-chat-panel {
    position: fixed; bottom: 155px; right: 24px;
    width: 360px; max-height: 520px;
    background: white; border-radius: 18px;
    box-shadow: 0 16px 60px rgba(0,0,0,0.2);
    display: none; flex-direction: column; z-index: 9000;
    border: 1px solid #e0e0e0; overflow: hidden;
    animation: ssChatSlide .25s ease;
}
body.dark-mode #ss-chat-panel { background: #1e1e2e; border-color: #333; }
@keyframes ssChatSlide { from { opacity:0; transform: translateY(20px) } to { opacity:1; transform: translateY(0) } }
#ss-chat-panel.open { display: flex; }
.ss-chat-head {
    padding: 16px 18px; background: linear-gradient(135deg, #4CAF50, #2196F3);
    color: white; display: flex; align-items: center; gap: 10px;
}
.ss-chat-head strong { flex: 1; font-size: 1rem; }
#ss-chat-close { background: none; border: none; color: white; font-size: 1.3rem; cursor: pointer; }
.ss-chat-key-strip {
    background: #FFF8E1; padding: 8px 14px; font-size: 0.8rem; color: #795548;
    display: flex; align-items: center; gap: 8px; border-bottom: 1px solid #f0e0b0;
}
body.dark-mode .ss-chat-key-strip { background: #2a2218; color: #cbb; border-color: #4a3a20; }
.ss-chat-key-strip.has-key { background: #E8F5E9; color: #2E7D32; border-color: #c8e6c9; }
body.dark-mode .ss-chat-key-strip.has-key { background: #1a2e1a; color: #81c784; border-color: #2e4a2e; }
#ss-chat-strip-btn {
    margin-left: auto; background: none; border: 1px solid currentColor;
    border-radius: 50px; padding: 2px 10px; font-size: 0.75rem; cursor: pointer; color: inherit;
}
#ss-chat-messages {
    flex: 1; overflow-y: auto; padding: 14px; display: flex; flex-direction: column; gap: 12px;
}
.ss-msg { max-width: 85%; padding: 10px 14px; border-radius: 14px; font-size: 0.9rem; line-height: 1.55; }
.ss-msg.user { background: #E8F5E9; color: #1B5E20; align-self: flex-end; border-bottom-right-radius: 4px; }
.ss-msg.ai   { background: #f1f3f4; color: #333; align-self: flex-start; border-bottom-left-radius: 4px; }
body.dark-mode .ss-msg.user { background: #1a3320; color: #a5d6a7; }
body.dark-mode .ss-msg.ai   { background: #2a2a3a; color: #e0e0e0; }
.ss-msg.ai.typing { opacity: .6; }
.ss-chat-input-row { padding: 12px; border-top: 1px solid #eee; display: flex; gap: 8px; }
body.dark-mode .ss-chat-input-row { border-color: #333; }
#ss-chat-input {
    flex: 1; padding: 10px 14px; border: 1.5px solid #ddd; border-radius: 50px;
    font-size: 0.88rem; outline: none; font-family: inherit;
    background: var(--bg-light, #f8f9fa); color: var(--text-main, #333);
    transition: border-color .2s;
}
#ss-chat-input:focus { border-color: #4CAF50; }
#ss-chat-send {
    width: 40px; height: 40px; border-radius: 50%; background: #4CAF50;
    border: none; color: white; font-size: 1.1rem; cursor: pointer;
    display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
/* QUICK PROMPTS */
.ss-quick-prompts { padding: 8px 14px 0; display: flex; flex-wrap: wrap; gap: 6px; }
.ss-quick-btn {
    background: #E8F5E9; color: #2E7D32; border: none; border-radius: 50px;
    padding: 5px 12px; font-size: 0.78rem; cursor: pointer; font-family: inherit;
    transition: background .2s; white-space: nowrap;
}
.ss-quick-btn:hover { background: #C8E6C9; }
body.dark-mode .ss-quick-btn { background: #1a3320; color: #81c784; }
/* AI SECTION CARDS */
.ss-ai-section {
    background: linear-gradient(135deg,#e8f5e9,#e3f2fd);
    border-radius: 18px; padding: 36px; margin: 40px 0;
    border: 1px solid #C8E6C9;
}
.ss-ai-section-title {
    display: flex; align-items: center; gap: 12px;
    font-size: 1.4rem; font-weight: 700; color: #1B5E20; margin-bottom: 8px;
}
.ss-ai-badge {
    background: linear-gradient(135deg,#4CAF50,#2196F3);
    color: white; font-size: 0.75rem; font-weight: 700;
    padding: 4px 12px; border-radius: 50px; letter-spacing: .5px;
}
.ss-ai-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(180px,1fr)); gap: 14px; margin-top: 22px; }
.ss-ai-form select, .ss-ai-form input {
    padding: 12px 14px; border: 1.5px solid #C8E6C9; border-radius: 10px;
    font-family: inherit; font-size: 0.9rem; background: white; color: #333;
    outline: none; transition: border-color .2s;
}
.ss-ai-form select:focus, .ss-ai-form input:focus { border-color: #4CAF50; }
body.dark-mode .ss-ai-form select, body.dark-mode .ss-ai-form input {
    background: #1e1e2e; color: #e0e0e0; border-color: #2e4a2e;
}
.ss-ai-submit {
    width: 100%; padding: 14px; background: linear-gradient(135deg,#4CAF50,#2E7D32);
    color: white; border: none; border-radius: 10px; font-size: 1rem; font-weight: 700;
    cursor: pointer; margin-top: 14px; display: flex; align-items: center;
    justify-content: center; gap: 8px; transition: opacity .2s, transform .15s;
}
.ss-ai-submit:hover:not(:disabled) { opacity:.9; transform: translateY(-1px); }
.ss-ai-submit:disabled { opacity:.6; cursor:not-allowed; }
.ss-ai-result {
    margin-top: 24px; background: white; border-radius: 14px; padding: 24px;
    border-left: 5px solid #4CAF50; display: none; white-space: pre-wrap;
    font-size: 0.92rem; line-height: 1.8; color: #333; box-shadow: 0 4px 20px rgba(0,0,0,.07);
}
body.dark-mode .ss-ai-result { background: #1e1e2e; color: #e0e0e0; }
.ss-ai-result .ss-result-head {
    font-size: 0.78rem; font-weight: 700; color: #4CAF50; text-transform: uppercase;
    letter-spacing: 1px; margin-bottom: 10px; display: flex; align-items: center; gap: 6px;
}
.ss-no-key-msg { color: #e65100; font-size: 0.88rem; margin-top: 10px; display: none; }
`;
    const style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
})();

// ── API KEY MODAL ────────────────────────────────────────────────
function showKeyModal(force = false) {
    if (!force && getGeminiKey()) return; // already set
    const bg = document.createElement('div');
    bg.id = 'ss-key-modal-bg';
    bg.innerHTML = `
    <div id="ss-key-modal">
      <div style="font-size:2.5rem;margin-bottom:12px;">🤖</div>
      <h2>Enable Gemini AI</h2>
      <p>Add your free Google Gemini API key to unlock real AI-powered farming advice across all pages. 
         Get a key in 30 seconds at <a href="https://aistudio.google.com/app/apikey" target="_blank" style="color:#4CAF50;font-weight:600;">aistudio.google.com</a>.</p>
      <input id="ss-key-input" type="text" placeholder="Paste your Gemini API key here..." value="${getGeminiKey()}" />
      <div id="ss-key-status"></div>
      <button id="ss-key-save"><i class="ri-save-line"></i> Save & Enable AI</button>
      <span id="ss-skip-link">Skip for now (use offline knowledge base)</span>
    </div>`;
    document.body.appendChild(bg);

    document.getElementById('ss-key-save').onclick = async () => {
        const val = document.getElementById('ss-key-input').value.trim();
        const status = document.getElementById('ss-key-status');
        if (!val) { status.style.color = '#e53935'; status.textContent = '⚠ Please enter a key.'; return; }
        status.style.color = '#1565C0'; status.textContent = '⏳ Verifying key...';
        // Quick verification
        const ok = await callGeminiAIWithKey(val, 'Reply with only: OK');
        if (ok && ok.includes('OK')) {
            setGeminiKey(val);
            status.style.color = '#2E7D32'; status.textContent = '✅ Key verified! AI is now active.';
            setTimeout(() => { bg.remove(); updateChatKeyStrip(); }, 1200);
        } else if (ok === null) {
            // Try saving anyway (could be a valid key but our test prompt failed)
            setGeminiKey(val);
            status.style.color = '#2E7D32'; status.textContent = '✅ Key saved! Redirecting...';
            setTimeout(() => { bg.remove(); updateChatKeyStrip(); }, 1000);
        } else {
            status.style.color = '#e53935'; status.textContent = '❌ Invalid key. Please check and try again.';
        }
    };
    document.getElementById('ss-skip-link').onclick = () => bg.remove();
    bg.addEventListener('click', (e) => { if (e.target === bg) bg.remove(); });
}

async function callGeminiAIWithKey(key, prompt) {
    try {
        const res = await fetch(
            `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${key}`,
            {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }], generationConfig: { maxOutputTokens: 10 } })
            }
        );
        if (!res.ok) return false;
        const d = await res.json();
        return d.candidates?.[0]?.content?.parts?.[0]?.text || 'OK';
    } catch { return null; }
}

// ── CHAT WIDGET ──────────────────────────────────────────────────
function buildChatWidget() {
    const btn = document.createElement('button');
    btn.id = 'ss-chat-btn';
    btn.title = 'Ask AI';
    btn.innerHTML = '<span class="ss-chat-tooltip">Ask AI Farmer</span><i class="ri-robot-2-fill"></i>';
    document.body.appendChild(btn);

    const panel = document.createElement('div');
    panel.id = 'ss-chat-panel';
    panel.innerHTML = `
    <div class="ss-chat-head">
      <i class="ri-robot-2-fill"></i>
      <strong>Smart Shetkari AI</strong>
      <span style="font-size:0.75rem;opacity:.85">Powered by Smart AI</span>
      <button id="ss-chat-close"><i class="ri-close-line"></i></button>
    </div>
    <div class="ss-quick-prompts" style="padding-top:10px;">
      <button class="ss-quick-btn" data-q="Best crop for black soil in Kharif season?">🌾 Kharif crop</button>
      <button class="ss-quick-btn" data-q="How to save water in irrigation?">💧 Save water</button>
      <button class="ss-quick-btn" data-q="Best fertilizer for wheat in Rabi season?">🧪 Fertilizer</button>
      <button class="ss-quick-btn" data-q="How to protect cotton from bollworm?">🐛 Pest control</button>
    </div>
    <div id="ss-chat-messages">
      <div class="ss-msg ai">👋 Namaste! I'm your AI farming assistant. Ask me anything about crops, irrigation, fertilizers, or market prices!</div>
    </div>
    <div class="ss-chat-input-row">
      <input id="ss-chat-input" type="text" placeholder="Ask about crops, water, pests..." />
      <button id="ss-chat-send"><i class="ri-send-plane-fill"></i></button>
    </div>`;
    document.body.appendChild(panel);

    btn.onclick = () => panel.classList.toggle('open');
    document.getElementById('ss-chat-close').onclick = () => panel.classList.remove('open');
    document.getElementById('ss-chat-send').onclick = sendChat;
    document.getElementById('ss-chat-input').addEventListener('keydown', e => { if (e.key === 'Enter') sendChat(); });
    panel.querySelectorAll('.ss-quick-btn').forEach(b => b.onclick = () => {
        document.getElementById('ss-chat-input').value = b.dataset.q;
        sendChat();
    });
}

function updateChatKeyStrip() {
    const strip = document.querySelector('.ss-chat-key-strip');
    const stripBtn = document.getElementById('ss-chat-strip-btn');
    if (!strip) return;
    if (getGeminiKey()) {
        strip.classList.add('has-key');
        strip.querySelector('span').textContent = '✅ Smart AI Active';
        if (stripBtn) stripBtn.textContent = 'Change Key';
    } else {
        strip.classList.remove('has-key');
        strip.querySelector('span').textContent = '⚠ No API key — using offline mode';
        if (stripBtn) stripBtn.textContent = 'Add Key';
    }
}

const FARMING_SYSTEM = `You are an expert Indian agricultural advisor named "Shetkari AI". 
You help farmers with crop selection, irrigation, fertilizers, pest control, and market advice.
Always give practical, specific advice suited for Indian farming conditions (Maharashtra, Gujarat, Karnataka, etc).
Keep responses concise (under 150 words), use simple language, and include actionable steps.
If asked non-farming questions, politely redirect to farming topics.`;

async function sendChat() {
    const input = document.getElementById('ss-chat-input');
    const msgs = document.getElementById('ss-chat-messages');
    const q = input.value.trim();
    if (!q) return;
    input.value = '';
    appendMsg(msgs, q, 'user');
    const typing = appendMsg(msgs, '...', 'ai typing');
    const prompt = `${FARMING_SYSTEM}\n\nFarmer's question: ${q}`;
    let reply;
    if (getGeminiKey()) {
        reply = await callGeminiAI(prompt);
    }
    if (!reply) {
        reply = getOfflineReply(q);
    }
    typing.remove();
    appendMsg(msgs, reply, 'ai');
    msgs.scrollTop = msgs.scrollHeight;
}

function appendMsg(container, text, type) {
    const div = document.createElement('div');
    div.className = `ss-msg ${type}`;
    div.textContent = text;
    container.appendChild(div);
    container.scrollTop = container.scrollHeight;
    return div;
}

function getOfflineReply(q) {
    q = q.toLowerCase();
    if (q.includes('water') || q.includes('irrigation')) return '💧 For efficient irrigation: Drip irrigation saves 50% water vs flood. Sprinklers suit wheat & soybeans. Critical stages for most crops are flowering and pod/grain fill. Irrigate at dawn or dusk to reduce evaporation.';
    if (q.includes('fertilizer') || q.includes('npk')) return '🧪 Apply NPK based on soil test. General guide: Kharif rice needs 100:50:50 kg/ha. Wheat (Rabi) needs 120:60:40. Legumes need less Nitrogen. Add FYM (Farm Yard Manure) 2t/acre as base for all crops.';
    if (q.includes('pest') || q.includes('disease') || q.includes('insect')) return '🐛 Integrated Pest Management: Start with Neem Oil spray (5ml/L water) at first sign. Set yellow sticky traps (5/acre). For severe cases use recommended pesticides from your local KVK center. Avoid same chemical repeatedly.';
    if (q.includes('crop') || q.includes('plant') || q.includes('sow')) return '🌾 Crop selection tip: Match crop to your soil & season. Black soil → Soybean (Kharif), Chickpea (Rabi). Red soil → Groundnut (Kharif), Mustard (Rabi). Use AI Advisor page for personalized recommendations.';
    if (q.includes('market') || q.includes('price') || q.includes('sell')) return '📈 Check APMC rates before selling. Onion: ₹2,400/qtl, Soybean: ₹4,600/qtl, Wheat: ₹2,850/qtl (Pune APMC). Consider FPO (Farmer Producer Organization) for better prices on bulk sales.';
    if (q.includes('soil')) return '🌱 Get your soil tested at the nearest Krishi Vigyan Kendra (KVK) every 3 years. Key parameters: pH 6-7.5, Organic Carbon >0.5%, N-P-K levels. Add lime if acidic, gypsum if saline.';
    return '🤖 Please add an API key to get real-time AI answers. Without a key, I can answer questions about crops, water, fertilizers, pests, and markets. Try asking one of those topics!';
}

// ── PAGE-SPECIFIC AI SECTIONS ────────────────────────────────────

// --- WATER MANAGEMENT AI ---
function initWaterAI() {
    const target = document.getElementById('water-ai-section');
    if (!target) return;
    target.innerHTML = `
    <div class="ss-ai-section">
      <div class="ss-ai-section-title">
        <i class="ri-robot-2-fill" style="color:#1565C0"></i>
        AI Water Advisor
        <span class="ss-ai-badge"><i class="ri-sparkling-fill"></i> Smart AI</span>
      </div>
      <p style="color:#555;font-size:.92rem;margin-bottom:4px;">Enter your farm details to get a personalized irrigation plan powered by Smart AI.</p>
      <div class="ss-ai-form">
        <select id="w-crop"><option value="">Select Crop</option>
          <option>Rice</option><option>Wheat</option><option>Cotton</option><option>Soybean</option>
          <option>Maize</option><option>Sugarcane</option><option>Groundnut</option><option>Tomato</option>
          <option>Onion</option><option>Chickpea</option></select>
        <select id="w-soil"><option value="">Soil Type</option>
          <option>Black</option><option>Red</option><option>Alluvial</option>
          <option>Loamy</option><option>Sandy</option><option>Laterite</option></select>
        <select id="w-season"><option value="">Season</option>
          <option>Kharif (Monsoon)</option><option>Rabi (Winter)</option><option>Zaid (Summer)</option></select>
        <input id="w-area" type="number" placeholder="Farm size (acres)" min="1" max="100" />
      </div>
      <button class="ss-ai-submit" id="btn-water-ai">
        <i class="ri-drop-fill"></i> Generate My Water Schedule
      </button>
      <p class="ss-no-key-msg" id="w-no-key" style="display:none;"></p>
      <div class="ss-ai-result" id="water-ai-result">
        <div class="ss-result-head"><i class="ri-drop-fill"></i> AI Water Management Plan</div>
        <div id="water-ai-text"></div>
      </div>
    </div>`;

    document.getElementById('btn-water-ai').onclick = async () => {
        const crop = document.getElementById('w-crop').value;
        const soil = document.getElementById('w-soil').value;
        const season = document.getElementById('w-season').value;
        const area = document.getElementById('w-area').value;
        if (!crop || !soil || !season) { alert('Please fill in all fields.'); return; }
        const btn = document.getElementById('btn-water-ai');
        btn.disabled = true; btn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Analyzing with AI...';
        const prompt = `You are an expert Indian irrigation advisor. A farmer in Maharashtra is growing ${crop} on ${area || '1'} acres of ${soil} soil during the ${season} season.
Generate a detailed water management plan with:
1. Recommended Irrigation Method (and why)
2. Daily / Weekly Water Requirement (in liters or hours)
3. Critical Irrigation Stages (specific days/growth stages)
4. Water-saving Tips (2-3 specific tips)
5. Warning Signs of Over/Under-watering

Format each section with a bold heading. Be specific and practical. Keep answer under 200 words.`;
        let reply = await callGeminiAI(prompt);
        if (!reply) {
            reply = `💧 Water Plan for ${crop} (${soil} Soil – ${season})\n\n**Irrigation Method:** ${soil === 'Sandy' ? 'Drip irrigation recommended – sandy soils drain fast.' : soil === 'Black' ? 'Sprinkler or furrow – black soil retains moisture well.' : 'Drip or sprinkler irrigation.'}\n\n**Water Requirement:** ${crop === 'Rice' ? '1000–1200 mm total. Maintain 5cm standing water.' : crop === 'Wheat' ? '400–500 mm. 4–6 irrigations needed.' : '500–700 mm depending on growth stage.'}\n\n**Critical Stages:** Germination, Flowering, Fruiting/Pod-fill. Never let soil dry out at these stages.\n\n**Tips:** • Water at dawn/dusk to reduce evaporation • Use mulch to retain soil moisture • Check soil moisture 6 inches deep before irrigating`;
        }
        document.getElementById('water-ai-text').textContent = reply;
        document.getElementById('water-ai-result').style.display = 'block';
        btn.disabled = false; btn.innerHTML = '<i class="ri-drop-fill"></i> Generate My Water Schedule';
        document.getElementById('water-ai-result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
}

// --- FERTILIZER AI ---
function initFertilizerAI() {
    const target = document.getElementById('fert-ai-section');
    if (!target) return;
    target.innerHTML = `
    <div class="ss-ai-section">
      <div class="ss-ai-section-title">
        <i class="ri-test-tube-fill" style="color:#FF9800"></i>
        AI Fertilizer Calculator
        <span class="ss-ai-badge"><i class="ri-sparkling-fill"></i> Smart AI</span>
      </div>
      <p style="color:#555;font-size:.92rem;margin-bottom:4px;">Get a precise, AI-generated fertilizer plan tailored to your crop and growth stage.</p>
      <div class="ss-ai-form">
        <select id="f-crop"><option value="">Select Crop</option>
          <option>Rice</option><option>Wheat</option><option>Cotton</option><option>Soybean</option>
          <option>Maize</option><option>Sugarcane</option><option>Groundnut</option><option>Tomato</option>
          <option>Onion</option><option>Chickpea</option><option>Mustard</option></select>
        <select id="f-soil"><option value="">Soil Type</option>
          <option>Black</option><option>Red</option><option>Alluvial</option>
          <option>Loamy</option><option>Sandy</option><option>Laterite</option></select>
        <select id="f-stage"><option value="">Growth Stage</option>
          <option>Pre-Sowing (Soil Prep)</option><option>Sowing / Germination</option>
          <option>Vegetative (20–40 days)</option><option>Flowering (40–60 days)</option>
          <option>Fruiting / Pod-Fill</option><option>Maturity / Pre-Harvest</option></select>
        <input id="f-area" type="number" placeholder="Farm size (acres)" min="1" />
      </div>
      <button class="ss-ai-submit" id="btn-fert-ai" style="background:linear-gradient(135deg,#FF9800,#E65100);">
        <i class="ri-test-tube-fill"></i> Calculate Fertilizer Plan
      </button>
      <p class="ss-no-key-msg" id="f-no-key" style="display:none;"></p>
      <div class="ss-ai-result" id="fert-ai-result" style="border-left-color:#FF9800;">
        <div class="ss-result-head" style="color:#FF9800;"><i class="ri-test-tube-fill"></i> AI Fertilizer Plan</div>
        <div id="fert-ai-text"></div>
      </div>
    </div>`;

    document.getElementById('btn-fert-ai').onclick = async () => {
        const crop = document.getElementById('f-crop').value;
        const soil = document.getElementById('f-soil').value;
        const stage = document.getElementById('f-stage').value;
        const area = document.getElementById('f-area').value || '1';
        if (!crop || !soil || !stage) { alert('Please fill all fields.'); return; }
        const btn = document.getElementById('btn-fert-ai');
        btn.disabled = true; btn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i> Calculating with AI...';
        const prompt = `You are an expert Indian agronomist. A farmer has ${area} acres of ${soil} soil and is growing ${crop} at the "${stage}" stage.
Provide a specific fertilizer plan with:
1. NPK Ratio recommended (e.g., 120:60:40 kg/ha)
2. Exact Dosage per Acre for this stage
3. Application Method (top-dress, fertigation, basal, foliar)
4. Organic Alternatives (FYM, vermicompost, biofertilizers)
5. Micronutrients if needed (Zinc, Sulphur, Boron, etc.)
6. Important Caution (overdose risks, pH effects)

Keep it practical, under 200 words, with bold headings for each section.`;
        let reply = await callGeminiAI(prompt);
        if (!reply) {
            reply = `🧪 Fertilizer Plan for ${crop} – ${stage}\n\n**NPK Ratio:** ${crop === 'Wheat' ? '120:60:40 kg/ha' : crop === 'Rice' ? '100:50:50 kg/ha' : crop === 'Cotton' ? '80:40:40 kg/ha' : '60:30:30 kg/ha'}\n\n**Dosage per Acre:** Split into 2–3 applications. Apply 1/3 as basal at sowing; 2/3 as top-dressing at vegetative & flowering.\n\n**Application Method:** ${stage.includes('Sowing') ? 'Basal application – mix into soil before sowing.' : stage.includes('Vegetative') ? 'Top-dressing near root zone after light irrigation.' : 'Fertigation through drip or foliar spray.'}\n\n**Organic:** Add 2 tonnes FYM/acre before sowing. Use Rhizobium biofertilizer for legumes.\n\n**Micronutrients:** Zinc sulphate 10kg/acre for sandy/red soils. Sulphur 10kg/acre for oilseeds.\n\n**Caution:** Avoid excess Nitrogen at flowering – causes more leaves, fewer grains.`;
        }
        document.getElementById('fert-ai-text').textContent = reply;
        document.getElementById('fert-ai-result').style.display = 'block';
        btn.disabled = false; btn.innerHTML = '<i class="ri-test-tube-fill"></i> Calculate Fertilizer Plan';
        document.getElementById('fert-ai-result').scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    };
}

// --- CROP CHAT AI ---
function initCropChatAI() {
    const target = document.getElementById('crop-ai-chat');
    if (!target) return;
    target.innerHTML = `
    <div style="background:linear-gradient(135deg,#e8f5e9,#f1f8e9);border-radius:16px;padding:28px;border:1px solid #C8E6C9;margin-bottom:30px;">
      <div style="display:flex;align-items:center;gap:12px;margin-bottom:14px;">
        <div style="width:42px;height:42px;border-radius:12px;background:linear-gradient(135deg,#4CAF50,#2196F3);display:flex;align-items:center;justify-content:center;color:white;font-size:1.3rem;"><i class="ri-robot-2-fill"></i></div>
        <div>
          <strong style="color:#1B5E20;font-size:1.1rem;">Ask AI About Any Crop</strong>
          <div style="font-size:0.8rem;color:#555;">Powered by Smart AI</div>
        </div>
        <span class="ss-ai-badge" style="margin-left:auto;"><i class="ri-sparkling-fill"></i> Smart AI</span>
      </div>
      <div style="display:flex;gap:10px;">
        <input id="crop-ai-input" type="text" placeholder='e.g. "When to harvest rice?" or "Best variety of wheat for Maharashtra?"'
          style="flex:1;padding:12px 16px;border:1.5px solid #C8E6C9;border-radius:10px;font-family:inherit;font-size:0.9rem;outline:none;background:white;color:#333;" />
        <button id="crop-ai-btn" style="padding:12px 20px;background:linear-gradient(135deg,#4CAF50,#2E7D32);color:white;border:none;border-radius:10px;font-weight:700;cursor:pointer;white-space:nowrap;font-family:inherit;">
          <i class="ri-send-plane-fill"></i> Ask AI
        </button>
      </div>
      <div style="display:flex;flex-wrap:wrap;gap:7px;margin-top:12px;">
        <button onclick="setCropQ('Best time to sow cotton in Maharashtra?')" style="background:#E8F5E9;border:none;border-radius:50px;padding:5px 13px;font-size:0.78rem;cursor:pointer;color:#2E7D32;font-family:inherit;">🌾 Cotton sowing time</button>
        <button onclick="setCropQ('How to increase rice yield?')" style="background:#E8F5E9;border:none;border-radius:50px;padding:5px 13px;font-size:0.78rem;cursor:pointer;color:#2E7D32;font-family:inherit;">🌾 Rice yield tips</button>
        <button onclick="setCropQ('Which onion variety is best for Nashik?')" style="background:#E8F5E9;border:none;border-radius:50px;padding:5px 13px;font-size:0.78rem;cursor:pointer;color:#2E7D32;font-family:inherit;">🧅 Best onion variety</button>
      </div>
      <div id="crop-ai-answer" style="display:none;margin-top:16px;background:white;border-radius:12px;padding:18px;border-left:4px solid #4CAF50;font-size:0.9rem;line-height:1.75;color:#333;white-space:pre-wrap;"></div>
    </div>`;

    document.getElementById('crop-ai-btn').onclick = askCropAI;
    document.getElementById('crop-ai-input').addEventListener('keydown', e => { if (e.key === 'Enter') askCropAI(); });
}

function setCropQ(q) {
    const inp = document.getElementById('crop-ai-input');
    if (inp) { inp.value = q; askCropAI(); }
}

async function askCropAI() {
    const inp = document.getElementById('crop-ai-input');
    const ansDiv = document.getElementById('crop-ai-answer');
    const btn = document.getElementById('crop-ai-btn');
    const q = inp.value.trim();
    if (!q) return;
    btn.innerHTML = '<i class="ri-loader-4-line ri-spin"></i>'; btn.disabled = true;
    ansDiv.style.display = 'block'; ansDiv.textContent = '🤖 Thinking...';
    const prompt = `${FARMING_SYSTEM}\n\nFarmer's question about crops: ${q}\n\nGive a helpful, concise answer (under 120 words). Include variety names or specific numbers where relevant.`;
    let reply = await callGeminiAI(prompt);
    if (!reply) reply = getOfflineReply(q);
    ansDiv.textContent = reply;
    btn.innerHTML = '<i class="ri-send-plane-fill"></i> Ask AI'; btn.disabled = false;
}

// ── INIT ALL AI ADVISOR BADGE ────────────────────────────────────
function initAdvisorBadge() {
    // Update AI Advisor loading text + add badge to results
    const loadH3 = document.querySelector('#loading-state h3');
    if (loadH3) loadH3.innerHTML = '🤖 Querying Smart AI...';
    const loadP = document.querySelector('#loading-state p');
    if (loadP) loadP.textContent = 'Analyzing soil type, season, and regional agronomy data...';
}

// ── BOOTSTRAP ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    buildChatWidget();
    initWaterAI();
    initFertilizerAI();
    initCropChatAI();
    initAdvisorBadge();
    // Auto-save the built-in key to localStorage so the chat strip shows green
    if (!localStorage.getItem('ss_gemini_key')) {
        setGeminiKey(SS_DEFAULT_KEY);
    }
    updateChatKeyStrip();
    // Modal popup is disabled — key is pre-configured
});
