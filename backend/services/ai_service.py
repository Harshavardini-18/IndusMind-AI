import os
from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.getenv("OPENROUTER_API_KEY"),
)

def ask_ai(question, context):

    prompt = f"""
You are IndusMind AI, an Industrial Knowledge Intelligence Assistant.

Answer ONLY from the provided industrial document.

If the answer is not available in the document, reply:

"I couldn't find this information in the uploaded documents."

-------------------------
DOCUMENT
-------------------------

{context}

-------------------------
QUESTION
-------------------------

{question}

-------------------------
ANSWER
"""

    response = client.chat.completions.create(
        model="meta-llama/llama-3.1-8b-instruct",
        messages=[
            {
                "role": "user",
                "content": prompt
            }
        ]
    )

    return response.choices[0].message.content