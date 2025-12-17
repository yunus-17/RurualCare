@echo off
echo Installing voice recognition packages for Tamil Health Chatbot...
echo.

echo Attempting to install PyAudio...
pip install pyaudio
if %errorlevel% neq 0 (
    echo PyAudio installation failed. Trying alternative method...
    echo.
    echo Installing pipwin for Windows wheel packages...
    pip install pipwin
    if %errorlevel% neq 0 (
        echo pipwin installation failed. Trying direct wheel download...
        pip install https://download.lfd.uci.edu/pythonlibs/archived/whl/PyAudio-0.2.11-cp312-cp312-win_amd64.whl
    ) else (
        echo Installing PyAudio via pipwin...
        pipwin install pyaudio
    )
)

echo.
echo Installing other required packages...
pip install streamlit
pip install speech_recognition
pip install python-dotenv
pip install google-generativeai

echo.
echo Installation complete!
echo.
echo If PyAudio installation failed, the chatbot will use web-based voice recognition.
echo This works in most modern browsers without requiring PyAudio.
echo.
echo To run the chatbot, use: streamlit run chatbot.py
pause
