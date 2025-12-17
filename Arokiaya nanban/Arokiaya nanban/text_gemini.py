from dotenv import load_dotenv
import os
import google.generativeai as genai

load_dotenv()
API_KEY = os.getenv("GEMINI_API_KEY")

if not API_KEY:
    print("❌ GEMINI_API_KEY not found")
    exit()

print("✅ GEMINI_API_KEY loaded")

genai.configure(api_key=API_KEY)
model = genai.GenerativeModel("gemini-1.5-flash")

resp = model.generate_content("Say hello in Tamil")
print("Response:", resp.text)
