import spacy
import json
from flask import Flask, jsonify, request
from flask_cors import CORS, cross_origin

app = Flask(__name__)
cors = CORS(app) 
app.config['CORS_HEADERS'] = 'Content-Type'



@app.route("/", methods = ["POST"])
@cross_origin()
def lemmatize():
    rawlyric = json.loads(request.data, strict=False)

#Note for later, insert code here to verify header/data type and key value pairs
    print(type(rawlyric))
    print(rawlyric.items())
    
    nlp = spacy.load("en_core_web_sm")

    doc = nlp(rawlyric["content"])

    output = set()
    for token in doc:
        if token.pos_ == 'VERB' or token.pos_ == 'NOUN':
            output.add(token.text)
    #print(output)
    return jsonify(list(sorted(output))), 200
    #return rawlyric
if __name__== '__main__':
    lemmatize()