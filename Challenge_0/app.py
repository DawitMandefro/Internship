from flask import Flask, render_template, request, jsonify

from survivors import findSurvivorPosition
from number_converter import arabicToGeez

app = Flask(__name__)


# ==========================
# Home Page
# ==========================

@app.route("/")
def home():
    return render_template("index.html")


# ==========================
# Survivor Page
# ==========================

@app.route("/survivor")
def survivor():
    return render_template("survivor/index.html")


@app.route("/survivor/solve", methods=["POST"])
def survivor_solve():

    data = request.get_json()

    n = int(data["n"])
    k = int(data["k"])

    survivor = findSurvivorPosition(n, k)

    return jsonify({
        "survivor": survivor
    })


# ==========================
# Converter Page
# ==========================

@app.route("/converter")
def converter():

    return render_template("converter/index.html")


@app.route("/converter/convert", methods=["POST"])
def convert():

    data = request.get_json()

    number = int(data["number"])

    geez = arabicToGeez(number)

    return jsonify({
        "geez": geez
    })


# ==========================
# Run Flask
# ==========================

if __name__ == "__main__":
    app.run(debug=True)