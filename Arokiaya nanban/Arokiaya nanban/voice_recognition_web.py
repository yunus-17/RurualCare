import streamlit as st
import streamlit.components.v1 as components
import json
from typing import Optional

def mic_recorder_web(language="ta-IN") -> Optional[str]:
    """
    Web-based voice recorder using browser's Speech Recognition API.
    This doesn't require PyAudio installation.
    
    Args:
        language (str): Language code for speech recognition (default: "ta-IN")
    
    Returns:
        Optional[str]: Recognized text or None if no speech detected/error occurred
    """
    
    # HTML/JavaScript for web-based speech recognition
    mic_html = f"""
    <div style="display:flex;flex-direction:column;align-items:center;padding:20px;">
        <button id="recBtn" style="
            font-size:24px;
            padding:15px 30px;
            border-radius:50px;
            cursor:pointer;
            background:linear-gradient(45deg, #4CAF50, #45a049);
            color:white;
            border:none;
            box-shadow:0 4px 8px rgba(0,0,0,0.2);
            transition:all 0.3s ease;
        ">🎤 பேச தொடங்கு</button>
        
        <div id="status" style="
            font-size:14px;
            margin-top:10px;
            color:#666;
            text-align:center;
        ">குரல் உள்ளீட்டிற்கு தயாராக உள்ளது</div>
        
        <div id="result" style="
            margin-top:15px;
            padding:10px;
            background:#f0f8ff;
            border-radius:8px;
            min-height:40px;
            display:none;
            width:100%;
            text-align:center;
        "></div>
    </div>
    
    <script>
    const btn = document.getElementById("recBtn");
    const status = document.getElementById("status");
    const result = document.getElementById("result");
    
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (!SpeechRecognition) {{
        status.innerText = "உங்கள் உலாவியில் குரல் உள்ளீடு ஆதரிக்கப்படவில்லை";
        btn.disabled = true;
        btn.style.background = "#ccc";
    }} else {{
        const recognition = new SpeechRecognition();
        recognition.lang = '{language}';
        recognition.interimResults = false;
        recognition.maxAlternatives = 1;
        recognition.continuous = false;
        
        let isRecording = false;
        
        recognition.onstart = () => {{
            status.innerText = "🎤 கேட்கிறது... பேசுங்கள்";
            btn.innerText = "⏹️ நிறுத்து";
            btn.style.background = "linear-gradient(45deg, #f44336, #d32f2f)";
            isRecording = true;
        }};
        
        recognition.onend = () => {{
            status.innerText = "குரல் உள்ளீட்டிற்கு தயாராக உள்ளது";
            btn.innerText = "🎤 பேச தொடங்கு";
            btn.style.background = "linear-gradient(45deg, #4CAF50, #45a049)";
            isRecording = false;
        }};
        
        recognition.onerror = (e) => {{
            status.innerText = "பிழை: " + (e.error || "அறியப்படாத பிழை");
            btn.innerText = "🎤 பேச தொடங்கு";
            btn.style.background = "linear-gradient(45deg, #4CAF50, #45a049)";
            isRecording = false;
        }};
        
        recognition.onresult = (event) => {{
            const transcript = event.results[0][0].transcript;
            result.innerText = "நீங்கள் சொன்னது: " + transcript;
            result.style.display = "block";
            status.innerText = "✅ குரல் பதிவு முடிந்தது";
            
            // Send the result back to Streamlit
            Streamlit.setComponentValue(transcript);
        }};
        
        btn.onclick = () => {{
            if (!isRecording) {{
                try {{
                    recognition.start();
                }} catch(e) {{
                    status.innerText = "பிழை: " + e.message;
                }}
            }} else {{
                recognition.stop();
            }}
        }};
    }}
    </script>
    """
    
    # Use Streamlit's HTML component
    result = components.html(mic_html, height=200, key="voice_recorder_web")
    
    # Handle the result
    if result and isinstance(result, str) and result.strip():
        return result.strip()
    
    return None

def mic_recorder_with_ui_web(language="ta-IN") -> Optional[str]:
    """
    Streamlit UI wrapper for web-based mic_recorder function with Tamil labels.
    
    Args:
        language (str): Language code for speech recognition (default: "ta-IN")
    
    Returns:
        Optional[str]: Recognized text or None if no speech detected/error occurred
    """
    # Create columns for better layout
    col1, col2, col3 = st.columns([1, 2, 1])
    
    with col2:
        st.markdown("### 🎤 குரல் உள்ளீடு (Voice Input)")
        st.markdown("**பேசி உங்கள் அறிகுறிகளை சொல்லுங்கள்:**")
        
        # Web-based voice recorder
        result = mic_recorder_web(language=language)
        
        if result:
            # Store the result in session state
            st.session_state.voice_input_result = result
            st.success(f"✅ நீங்கள் சொன்னது: {result}")
            
            # Clear button
            if st.button("🗑️ அழிக்க", key="clear_voice_btn"):
                st.session_state.voice_input_result = ""
                st.rerun()
            
            return result
    
    return None

def clear_voice_input():
    """Clear the voice input from session state"""
    if hasattr(st.session_state, 'voice_input_result'):
        st.session_state.voice_input_result = ""
