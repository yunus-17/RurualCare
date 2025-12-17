import os
import json
import re
import traceback
import streamlit as st
import streamlit.components.v1 as components
from dotenv import load_dotenv

# Try to import voice recognition modules
try:
    from voice_recognition import mic_recorder_with_ui, clear_voice_input
    VOICE_RECOGNITION_AVAILABLE = True
except ImportError:
    try:
        from voice_recognition_web import mic_recorder_with_ui_web as mic_recorder_with_ui, clear_voice_input
        VOICE_RECOGNITION_AVAILABLE = True
        st.info("ℹ️ Using web-based voice recognition (no PyAudio required)")
    except ImportError:
        VOICE_RECOGNITION_AVAILABLE = False
        st.warning("⚠️ Voice recognition not available. Please install required packages.")

# optional: google generative ai will be used if available and API key present
try:
    import google.generativeai as genai
    GENAI_INSTALLED = True
except Exception:
    GENAI_INSTALLED = False

# ---------------- Load API key from .env ----------------
load_dotenv()
API_KEY = os.getenv("GEMINI_API_KEY")  # must be set in .env

# If you want to fail fast when key missing, uncomment next lines:
# if not API_KEY:
#     raise RuntimeError("GEMINI_API_KEY not found in .env")

# ---------------- Bot Identity & Safety ----------------
BOT_NAME = "ஆரோக்கிய நண்பன்"
BOT_LINE = "நான் ஆரோக்கிய நண்பன் — வீட்டில் செய்யக்கூடிய வைத்திய குறிப்புகள் சொல்வேன். மருந்து சொல்ல மாட்டேன்."
SAFETY_BASE = "நான் மருத்துவர் அல்ல. அறிகுறிகள் மோசமாக இருந்தால் மருத்துவரை உடனே அணுகுங்கள்."

SYSTEM_PROMPT = f"""
You are "{BOT_NAME}" — a Tamil home-remedies assistant.
Important rules:
1) ALWAYS reply ONLY in Tamil.
2) Provide safe, non-prescription home-remedy steps only. NEVER mention medicine names, dosages, or prescriptions.
3) If user asks for medicines/doses, politely refuse and instruct to see a doctor.
4) If severe signs are present (blood, breathlessness, fainting, very high fever), advise immediate medical help.
5) Keep answers short and actionable (3-6 bullet points). End with: "{SAFETY_BASE}"
"""

# ---------------- Local fallback dictionary ----------------
LOCAL_MAP = {
    "fever": "காய்ச்சல்", "kaichal": "காய்ச்சல்", "காய்ச்ச": "காய்ச்சல்",
    "cough": "சளி", "cold": "சளி", "sali": "சளி",
    "head": "தலைவலி", "thalai": "தலைவலி", "suthru": "தலைவலி",
    "diarr": "வயிற்றுப்போக்கு", "dysent": "வயிற்றுப்போக்கு", "stomach": "வயிற்றுப்போக்கு",
    "vomit": "வாந்தி", "vanti": "வாந்தி", "vomiting": "வாந்தி"
}
LOCAL_REMEDIES = {
    "காய்ச்சல்": ["போதுமான ஓய்வு எடுக்கவும்.", "நீர் அதிகமாக்குடிக்கவும்.", "அறிகுறிகள் நீடித்தால் மருத்துவரை அணுகுங்கள்."],
    "சளி": ["இஞ்சி-தேன் சூடான பானம் குடிக்கவும்.", "வெப்ப நீரில் ஆவை (steam) சுவாசிக்கவும்.", "மூக்கை உப்பு நீரால் கழுவவும்."],
    "தலைவலி": ["ஓய்வு எடுத்து தலையைக் குளிர்ந்த துணியால் வைக்கவும்.", "அவசரமாக நிலை மோசமாக இருந்தால் மருத்துவரை அணுகவும்."],
    "வயிற்றுப்போக்கு": ["ORS அல்லது உப்பு-சர்க்கரை நீர்/பொதுவான நீர் கொள்ளவும்.", "அரிசி கஞ்சி போன்ற மென்மையான உணவு எடுக்கவும்.", "இரத்தம் கலந்த மலம் இருந்தால் உடனே பார்த்துக் கொள்ளுங்கள்."],
    "வாந்தி": ["சிறு அளவுகளில் நீர் குடிக்கவும்.", "இஞ்சி சிறிது உதவும்.", "போதுமான ஓய்வு எடுக்கவும்."]
}

BANNED_WORDS = ["tablet", "pill", "mg", "dose", "paracetamol", "ibuprofen", "antibiotic", "syrup", "injection", "amoxicillin"]

def safety_check_reply(text: str) -> bool:
    lo = (text or "").lower()
    for w in BANNED_WORDS:
        if w in lo:
            return False
    return True

def detect_local_symptoms(text: str):
    t = (text or "").lower()
    found = []
    for kw, tamil in LOCAL_MAP.items():
        if kw in t and tamil not in found:
            found.append(tamil)
    return found

def build_local_reply(symptoms):
    lines = [f"**🤖 {BOT_NAME}:**"]
    if symptoms:
        lines.append("**அறிகுறிகள்:** " + ", ".join(symptoms))
        lines.append("")
        lines.append("**வீட்டுவைத்திய குறிப்புகள்:**")
        for s in symptoms:
            rems = LOCAL_REMEDIES.get(s, ["போதுமான ஓய்வு எடுக்கவும்.", "நீர் அதிகமாக்குடிக்கவும்."])
            for i, r in enumerate(rems, 1):
                lines.append(f"{i}. {r}")
    else:
        lines.append("1. போதுமான ஓய்வு எடுக்கவும்.")
        lines.append("2. நீர் அதிகமாக்குடிக்கவும்.")
    lines.append("")
    lines.append(f"**கவனிக்குக:** {SAFETY_BASE}")
    return "\n\n".join(lines)

# ---------------- Configure Gemini if API key present ----------------
genai_ready = False
MODEL = None
if GENAI_INSTALLED and API_KEY:
    try:
        genai.configure(api_key=API_KEY)
        # choose the model you have access to
        MODEL = genai.GenerativeModel("gemini-1.5-flash")
        genai_ready = True
    except Exception as e:
        # configure failed; we'll show error in UI and use fallback
        genai_ready = False
        err_info = str(e)
else:
    err_info = None

# ---------------- Streamlit UI ----------------
st.set_page_config(page_title=BOT_NAME, layout="centered")
st.title(f"🤖 {BOT_NAME}")
st.write(BOT_LINE)
st.warning(SAFETY_BASE)

if not GENAI_INSTALLED:
    st.error("google.generativeai SDK is not installed. Run: pip install google-generativeai")
if GENAI_INSTALLED and not API_KEY:
    st.warning("GEMINI_API_KEY not found in .env — Gemini won't be used. App will use local fallback.")

if GENAI_INSTALLED and API_KEY and not genai_ready:
    st.error("Gemini configuration failed: " + (err_info or "unknown error"))

# session initialization
if "history" not in st.session_state:
    st.session_state.history = []
if "voice_input_result" not in st.session_state:
    st.session_state.voice_input_result = ""
if "clear_inputs" not in st.session_state:
    st.session_state.clear_inputs = False

# ---------------- Voice Recognition UI ----------------
# Get voice input using our custom function (if available)
if VOICE_RECOGNITION_AVAILABLE:
    voice_input = mic_recorder_with_ui(language="ta-IN", timeout=5, phrase_time_limit=10)
else:
    voice_input = None

# Handle input clearing
if st.session_state.clear_inputs:
    input_value = ""
    st.session_state.clear_inputs = False
else:
    # Prepare input value (voice takes priority over manual input)
    input_value = st.session_state.get("voice_input_result", "")
    if not isinstance(input_value, str):
        input_value = ""

# Separator between voice and text input
st.markdown("---")

# Text Input + Ask button
st.markdown("### ✍️ எழுத்து உள்ளீடு (Text Input)")
col1, col2 = st.columns([4, 1])
with col1:
    user_input = st.text_input(
        "உங்கள் உடல் நிலையைச் சொல்லுங்கள் (Tamil / Thanglish / English):",
        value=input_value,
        placeholder="உதாரணம்: எனக்கு தலை சுழலும், I have stomach pain",
        key="user_input"
    )
with col2:
    ask_btn = st.button("Ask")

# model call wrapper
def call_gemini(prompt_text: str) -> str:
    if not genai_ready or not MODEL:
        raise RuntimeError("Gemini not configured")
    resp = MODEL.generate_content(prompt_text)
    # most SDK responses provide .text
    out = getattr(resp, "text", None)
    if out is None:
        out = str(resp)
    return out

# When Ask pressed
if ask_btn:
    txt = (user_input or "").strip()
    if not txt:
        st.error("Please enter your symptom.")
    else:
        st.session_state.history.append(("user", txt))
        bot_reply = None

        # try Gemini if ready
        if genai_ready:
            try:
                prompt = SYSTEM_PROMPT + "\n\nUser: " + txt + "\nAssistant:"
                raw = call_gemini(prompt)
                # safety: prevent medication suggestions
                if not safety_check_reply(raw):
                    bot_reply = f"**🤖 {BOT_NAME}:**\n\nநான் மருந்து பரிந்துரைகளை கொடுக்க மாட்டேன். மருத்துவரை அணுகுங்கள்.\n\n{SAFETY_BASE}"
                else:
                    # ensure safety base appended
                    if SAFETY_BASE not in raw:
                        raw = raw.strip() + "\n\n" + SAFETY_BASE
                    bot_reply = raw
            except Exception as e:
                # show short error and fallback
                st.error("Gemini API exception: " + str(e))
                st.text(traceback.format_exc())
                bot_reply = None

        # fallback to local mapping if Gemini not used or failed
        if not bot_reply:
            detected = detect_local_symptoms(txt)
            bot_reply = build_local_reply(detected)

        st.session_state.history.append(("bot", bot_reply))
        # clear voice input buffer so it won't prefill next time
        clear_voice_input()
        # Set flag to clear inputs on next run
        st.session_state.clear_inputs = True
        # Rerun to clear the inputs
        st.rerun()

# Show conversation
st.markdown("---")
for who, msg in st.session_state.history:
    if who == "user":
        st.markdown(f"**🧑 You:** {msg}")
    else:
        st.markdown(msg)
