from flask import Flask, render_template, jsonify, request
import re

app = Flask(__name__)


@app.route("/", methods=["GET"])
def home():
    return render_template("index.html")


@app.route("/match", methods=["POST"])
def match_regex():
    data = request.get_json(force=True)

    test_string = data.get("test_string", "")
    pattern = data.get("regex_pattern", "")

    if pattern.strip() == "":
        return jsonify({"ok": False, "error": "Regex pattern cannot be empty."})

    try:
        compiled = re.compile(pattern)

        matches = []
        for m in compiled.finditer(test_string):
            matches.append(
                {
                    "match": m.group(0),
                    "start": m.start(),
                    "end": m.end(),
                }
            )

        return jsonify(
            {
                "ok": True,
                "matches": matches,
                "count": len(matches),
            }
        )

    except re.error as e:
        return jsonify({"ok": False, "error": f"Invalid regex: {str(e)}"})


if __name__ == "__main__":
    app.run(debug=True)
