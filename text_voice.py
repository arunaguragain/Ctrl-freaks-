import pyttsx3
from gtts import gTTS
from playsound import playsound
import uuid
import os
import time
import edge_tts
import asyncio
import time

# ------------------- SETUP -------------------

LANGUAGES = {
    "en": "English",
    "ne": "Nepali"
}

def speak_english(text):
    """Best possible natural English TTS using Windows SAPI5 (offline)"""
    try:
        engine = pyttsx3.init("sapi5")

        # More natural pacing
        engine.setProperty("rate", 130)     # slower than before
        engine.setProperty("volume", 1.0)

        voices = engine.getProperty("voices")

        # Prefer Zira → then David
        selected_voice = voices[0].id
        for v in voices:
            name = v.name.lower()
            if "zira" in name:
                selected_voice = v.id
                break
            elif "david" in name:
                selected_voice = v.id

        engine.setProperty("voice", selected_voice)

        # Slight pause before speaking (sounds more human)
        time.sleep(0.1)

        engine.say(text)
        engine.runAndWait()
        engine.stop()

    except Exception as e:
        print("❌ English TTS error:", e)


# ------------------- NEPALI TTS (ONLINE) -------------------
def speak_nepali(text):
    async def _speak():
        filename = "ne_fast.mp3"
        communicate = edge_tts.Communicate(
            text=text,
            voice="ne-NP-HemkalaNeural",  # Natural Nepali voice
            rate="+5%"                  # 🔥 Speed increase
        )
        await communicate.save(filename)
        playsound(filename)
        os.remove(filename)

    asyncio.run(_speak())


# ------------------- INPUT HELPER -------------------

def get_input(prompt, valid=None):
    while True:
        value = input(prompt).strip().lower()
        if value == "exit":
            return None
        if valid is None or value in valid:
            return value
        print("❌ Invalid input")

# ------------------- MAIN LOOP -------------------

print("🔊 Text-to-Speech System")
print("English → Offline (Windows voice)")
print("Nepali → Online (Google TTS)")
print("Type 'exit' anytime to quit")

while True:
    lang = get_input("\nChoose language (en / ne): ", LANGUAGES)
    if lang is None:
        break

    text = get_input("Enter text: ")
    if text is None:
        break

    if lang == "en":
        speak_english(text)
    else:
        speak_nepali(text)

print("\n✅ Program exited cleanly")
