import spacy
import json
from flask import Flask, request, jsonify
from flask_cors import CORS, cross_origin

app = Flask(__name__)
CORS(app)
app.config['CORS_HEADERS'] = 'Content-Type'

nlp = spacy.load("en_core_web_sm")


# Teammate's Lemma_B endpoint
@app.route("/", methods=["POST"])
@cross_origin()
def process_lyrics():
    rawlyric = json.loads(request.data, strict=False)

    print(type(rawlyric))
    print(rawlyric.items())

    doc = nlp(rawlyric["content"])

    output = set()
    for token in doc:
        if token.pos_ == 'VERB' or token.pos_ == 'NOUN':
            output.add(token.text)

    return jsonify(list(sorted(output))), 200


# Our lyrics lemmatization endpoint
@app.route("/lemmatize", methods=["POST"])
def lemmatize():
    data = request.get_json()

    if not data or not data.get("text"):
        return jsonify({"error": "Text is required"}), 400

    doc = nlp(data["text"])

    words = [
        token.lemma_.lower()
        for token in doc
        if token.is_alpha and not token.is_stop
    ]

    return jsonify({"words": words})


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=True)