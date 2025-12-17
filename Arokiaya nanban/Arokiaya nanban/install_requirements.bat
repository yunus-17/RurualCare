@echo off
echo Installing required packages for Tamil Health Chatbot...
echo.

pip install streamlit
pip install speech_recognition
pip install pyaudio
pip install python-dotenv
pip install google-generativeai

echo.
echo Installation complete!
echo.
echo To run the chatbot, use: streamlit run chatbot.py
echo.
echo Note: If you get PyAudio installation errors on Windows, try:
echo pip install pipwin
echo pipwin install pyaudio
pause
