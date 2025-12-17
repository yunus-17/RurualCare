import speech_recognition as sr
import streamlit as st
import time
import threading
from typing import Optional

class VoiceRecognitionError(Exception):
    """Custom exception for voice recognition errors"""
    pass

def mic_recorder(language="en-IN", timeout=5, phrase_time_limit=10) -> Optional[str]:
    """
    Records audio from microphone and converts speech to text using Google Speech Recognition.
    
    Args:
        language (str): Language code for speech recognition (default: "en-IN")
        timeout (int): Timeout in seconds for listening (default: 5)
        phrase_time_limit (int): Maximum time for a phrase in seconds (default: 10)
    
    Returns:
        Optional[str]: Recognized text or None if no speech detected/error occurred
    """
    try:
        # Initialize recognizer
        recognizer = sr.Recognizer()
        microphone = sr.Microphone()
        
        # Adjust for ambient noise
        with microphone as source:
            st.info("🎤 குரல் உள்ளீட்டை கேட்கிறது... (Listening for voice input...)")
            recognizer.adjust_for_ambient_noise(source, duration=1)
            st.success("✅ குரல் உள்ளீட்டிற்கு தயாராக உள்ளது! (Ready for voice input!)")
        
        # Listen for audio
        with microphone as source:
            try:
                # Listen for audio with timeout
                audio = recognizer.listen(source, timeout=timeout, phrase_time_limit=phrase_time_limit)
                st.info("🔍 குரலை புரிந்துகொள்கிறது... (Processing speech...)")
                
                # Recognize speech using Google Speech Recognition
                text = recognizer.recognize_google(audio, language=language)
                
                if text and text.strip():
                    st.success(f"✅ நீங்கள் சொன்னது: {text}")
                    return text.strip()
                else:
                    st.warning("⚠️ குரல் கண்டறியப்படவில்லை (No speech detected)")
                    return None
                    
            except sr.WaitTimeoutError:
                st.warning("⏰ குரல் உள்ளீட்டிற்கு காத்திருக்கிறது... (Waiting for voice input...)")
                return None
                
    except sr.UnknownValueError:
        st.error("❌ குரல் புரிந்துகொள்ள முடியவில்லை (Could not understand speech)")
        return None
        
    except sr.RequestError as e:
        st.error(f"❌ குரல் உள்ளீடு சேவை பிழை: {str(e)} (Speech recognition service error)")
        return None
        
    except OSError as e:
        if "No default input device" in str(e):
            st.error("❌ மைக்ரோஃபோன் கிடைக்கவில்லை (Microphone not found)")
        else:
            st.error(f"❌ குரல் உள்ளீடு பிழை: {str(e)} (Voice input error)")
        return None
        
    except Exception as e:
        st.error(f"❌ எதிர்பாராத பிழை: {str(e)} (Unexpected error)")
        return None

def mic_recorder_with_ui(language="ta-IN", timeout=5, phrase_time_limit=10) -> Optional[str]:
    """
    Streamlit UI wrapper for mic_recorder function with Tamil labels.
    
    Args:
        language (str): Language code for speech recognition (default: "ta-IN")
        timeout (int): Timeout in seconds for listening (default: 5)
        phrase_time_limit (int): Maximum time for a phrase in seconds (default: 10)
    
    Returns:
        Optional[str]: Recognized text or None if no speech detected/error occurred
    """
    # Create columns for better layout
    col1, col2, col3 = st.columns([1, 2, 1])
    
    with col2:
        st.markdown("### 🎤 குரல் உள்ளீடு (Voice Input)")
        
        # Record button
        if st.button("🎤 பேச தொடங்கு", key="voice_record_btn", use_container_width=True):
            with st.spinner("குரல் பதிவு செய்கிறது... (Recording voice...)"):
                result = mic_recorder(language=language, timeout=timeout, phrase_time_limit=phrase_time_limit)
                if result:
                    # Store the result in session state
                    st.session_state.voice_input_result = result
                    st.rerun()
        
        # Show current voice input result
        if hasattr(st.session_state, 'voice_input_result') and st.session_state.voice_input_result:
            st.success(f"🎯 குரல் உள்ளீடு: {st.session_state.voice_input_result}")
            
            # Clear button
            if st.button("🗑️ அழிக்க", key="clear_voice_btn"):
                st.session_state.voice_input_result = ""
                st.rerun()
            
            return st.session_state.voice_input_result
    
    return None

def clear_voice_input():
    """Clear the voice input from session state"""
    if hasattr(st.session_state, 'voice_input_result'):
        st.session_state.voice_input_result = ""
