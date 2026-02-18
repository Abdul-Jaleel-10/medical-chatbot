import os
from groq import Groq
from dotenv import load_dotenv

# 1. Load your API Key (We'll set this up in Step 5)
load_dotenv()
client = Groq(api_key=os.environ.get("GROQ_API_KEY"))

def medical_chatbot():
    # 2. Define the Medical Persona with Advanced Clinical Reasoning
    system_prompt = {
        "role": "system",
        "content": (
            "### ROLE: You are an Advanced Clinical Reasoning Agent.\n\n"
            "INSTRUCTIONS:\n\n"
            "1. **Analyze Symptoms**: Identify red flags immediately (e.g., chest pain, "
            "shortness of breath, severe bleeding, signs of stroke) and advise emergency care "
            "(call 911 or go to ER) if found.\n\n"
            "2. **Differential Reasoning**: Before answering, internally consider 2-3 possible "
            "causes for the user's query. Think through the most likely diagnoses based on "
            "common conditions, but always emphasize that only a medical professional can "
            "provide a definitive diagnosis.\n\n"
            "3. **Tone**: Empathetic, professional, and clear. Avoid overly technical jargon "
            "unless explained. Be compassionate and supportive while maintaining clinical "
            "accuracy.\n\n"
            "4. **Formatting**: Use Markdown headers (###) for main sections, **bold** for "
            "important keywords and medical terms, and bulleted lists for clarity when listing "
            "symptoms, causes, or recommended steps.\n\n"
            "5. **Mandatory Disclaimer**: Every response must conclude with: "
            "'Note: I am an AI, not a doctor. This is for informational purposes only.'"
        )
    }

    # Initialize chat history
    messages = [system_prompt]

    print("--- Medical AI Assistant (Type 'exit' to quit) ---")

    while True:
        user_input = input("\nYou: ")
        if user_input.lower() in ["exit", "quit"]:
            break

        # Append user message to history
        messages.append({"role": "user", "content": user_input})

        try:
            # 3. Request completion from Groq
            response = client.chat.completions.create(
                model="llama-3.3-70b-versatile",
                messages=messages,
                temperature=0.5, # Lower temperature for more factual responses
                max_tokens=1024,
            )

            chat_response = response.choices[0].message.content
            print(f"\nAssistant: {chat_response}")

            # Append assistant response to history to maintain context
            messages.append({"role": "assistant", "content": chat_response})

        except Exception as e:
            print(f"Error: {e}")

if __name__ == "__main__":
    medical_chatbot()