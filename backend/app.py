from flask import Flask, request, jsonify
from flask_cors import CORS
import pandas as pd
import pickle
import json
import os
from datetime import datetime

app = Flask(__name__)

# ✅ Fix CORS (important for frontend)
CORS(app)

# ✅ Load model
model, feature_columns = pickle.load(open("churn_model.pkl", "rb"))

history_file = "history.json"


@app.route("/predict", methods=["POST"])
def predict():
    try:
        data = request.json
        print("INPUT:", data)

        # ✅ Convert input to dataframe
        input_data = pd.DataFrame([data])

        # ✅ Apply same encoding as training
        input_data = pd.get_dummies(input_data)

        # ✅ Match training columns
        input_data = input_data.reindex(columns=feature_columns, fill_value=0)

        # ✅ Predict
        prediction = model.predict(input_data)[0]
        probability = model.predict_proba(input_data)[0][1]

        # ✅ Risk level
        if probability > 0.7:
            risk = "High"
        elif probability > 0.4:
            risk = "Medium"
        else:
            risk = "Low"

        # ✅ Output format (IMPORTANT: match frontend)
        result = "Churn" if prediction == 1 else "No Churn"

        # ✅ LOAD HISTORY FIRST (fix your earlier bug)
        if os.path.exists(history_file):
            with open(history_file, "r") as f:
                history = json.load(f)
        else:
            history = []

        # ✅ Create record
        record = {
            "id": str(len(history) + 1),
            "prediction": result,
            "probability": round(probability * 100, 2),
            "risk_level": risk,
            "timestamp": datetime.utcnow().isoformat()
        }

        # ✅ Save history
        history.append(record)

        with open(history_file, "w") as f:
            json.dump(history, f, indent=4)

        # ✅ Return SAME data (important for frontend)
        return jsonify(record)

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500


@app.route("/history", methods=["GET"])
def get_history():
    try:
        if os.path.exists(history_file):
            with open(history_file, "r") as f:
                data = json.load(f)
        else:
            data = []

        return jsonify(data)

    except Exception as e:
        print("ERROR:", e)
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(debug=True)