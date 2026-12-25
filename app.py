import os
import requests

from flask import Flask, render_template, request, jsonify
from dotenv import load_dotenv

load_dotenv()

app = Flask(__name__)

TRANSLATION_API = "https://api.mymemory.translated.net/get"


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/translate", methods=["POST"])
def translate():
    data = request.get_json(silent=True) or {}

    text = data.get("text", "").strip()
    source = data.get("source", "en")
    target = data.get("target", "ta")

    # Validate input
    if not text:
        return jsonify({
            "error": "Please enter some text."
        }), 400

    if len(text) > 5000:
        return jsonify({
            "error": "Text must be 5000 characters or fewer."
        }), 400

    # No translation needed if languages are identical
    if source == target:
        return jsonify({
            "translation": text,
            "source": source,
            "target": target
        })

    try:
        params = {
            "q": text,
            "langpair": f"{source}|{target}"
        }

        email = os.getenv("MYMEMORY_EMAIL")

        if email:
            params["de"] = email

        response = requests.get(
            TRANSLATION_API,
            params=params,
            timeout=20
        )

        response.raise_for_status()

        result = response.json()

        if result.get("responseStatus") != 200:
            error_message = result.get(
                "responseDetails",
                "Translation service unavailable."
            )

            print(
                f"MyMemory API Error: {error_message}",
                flush=True
            )

            return jsonify({
                "error": error_message
            }), 502

        translated_text = result["responseData"]["translatedText"]

        return jsonify({
            "translation": translated_text,
            "source": source,
            "target": target
        })

    except requests.Timeout:
        print(
            "MyMemory API Error: Request timed out",
            flush=True
        )

        return jsonify({
            "error": "Translation timed out. Please try again."
        }), 504

    except requests.RequestException as exc:
        print(
            f"MyMemory API Error: {exc}",
            flush=True
        )

        return jsonify({
            "error": "Could not connect to the translation service."
        }), 502

    except (KeyError, ValueError) as exc:
        print(
            f"MyMemory Response Error: {exc}",
            flush=True
        )

        return jsonify({
            "error": "Unexpected response from translation service."
        }), 502

    except Exception as exc:
        print(
            f"Unexpected Translation Error: {exc}",
            flush=True
        )

        return jsonify({
            "error": "Something went wrong. Please try again."
        }), 500


if __name__ == "__main__":
    app.run(
        host="0.0.0.0",
        port=5000,
        debug=False
    )
