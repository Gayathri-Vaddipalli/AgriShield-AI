import os
from datetime import datetime

from flask import Flask, render_template, request, jsonify
from flask_cors import CORS
from werkzeug.utils import secure_filename

from ai_analyzer import analyze_crop_image


app = Flask(__name__)
CORS(app)

UPLOAD_FOLDER = "uploads"

ALLOWED_EXTENSIONS = {
    "jpg",
    "jpeg",
    "png",
    "webp"
}

app.config["UPLOAD_FOLDER"] = UPLOAD_FOLDER
app.config["MAX_CONTENT_LENGTH"] = 10 * 1024 * 1024

os.makedirs(UPLOAD_FOLDER, exist_ok=True)


def allowed_file(filename):
    if "." not in filename:
        return False

    extension = filename.rsplit(".", 1)[1].lower()

    return extension in ALLOWED_EXTENSIONS


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/health")
def health():

    return jsonify({
        "success": True,
        "application": "AgriShield AI",
        "status": "online",
        "time": datetime.now().isoformat()
    })


@app.route("/api/analyze", methods=["POST"])
def analyze_crop():

    if "crop_image" not in request.files:

        return jsonify({
            "success": False,
            "message": "Please upload a crop image."
        }), 400

    file = request.files["crop_image"]

    if file.filename == "":

        return jsonify({
            "success": False,
            "message": "No image selected."
        }), 400

    if not allowed_file(file.filename):

        return jsonify({
            "success": False,
            "message": "Allowed formats: JPG, JPEG, PNG and WEBP."
        }), 400

    filename = secure_filename(file.filename)

    timestamp = datetime.now().strftime("%Y%m%d_%H%M%S")

    final_filename = f"{timestamp}_{filename}"

    filepath = os.path.join(
        app.config["UPLOAD_FOLDER"],
        final_filename
    )

    file.save(filepath)

    result = analyze_crop_image(filepath)

    result["filename"] = final_filename

    return jsonify({
        "success": True,
        "analysis": result
    })


@app.route("/api/irrigation", methods=["POST"])
def irrigation():

    data = request.get_json(silent=True) or {}

    crop = data.get("crop", "Rice")

    try:
        soil_moisture = float(
            data.get("soil_moisture", 40)
        )

        rainfall = float(
            data.get("rainfall", 0)
        )

    except (ValueError, TypeError):

        return jsonify({
            "success": False,
            "message": "Invalid numerical values."
        }), 400

    if rainfall >= 10:

        recommendation = (
            "Delay irrigation because rainfall is expected."
        )

        water_amount = "0 mm"

    elif soil_moisture < 25:

        recommendation = (
            "Irrigation is recommended soon."
        )

        water_amount = "25-30 mm"

    elif soil_moisture < 40:

        recommendation = (
            "Light irrigation is recommended."
        )

        water_amount = "15-20 mm"

    else:

        recommendation = (
            "No immediate irrigation is required."
        )

        water_amount = "0-10 mm"

    return jsonify({
        "success": True,
        "crop": crop,
        "soil_moisture": soil_moisture,
        "rainfall": rainfall,
        "recommendation": recommendation,
        "water_amount": water_amount
    })


@app.route("/api/profit", methods=["POST"])
def profit_predictor():

    data = request.get_json(silent=True) or {}

    try:

        area = float(data.get("area", 1))

        yield_per_acre = float(
            data.get("yield_per_acre", 20)
        )

        price = float(
            data.get("price", 2000)
        )

        cost_per_acre = float(
            data.get("cost", 20000)
        )

    except (ValueError, TypeError):

        return jsonify({
            "success": False,
            "message": "Please enter valid numbers."
        }), 400

    total_yield = area * yield_per_acre

    revenue = total_yield * price

    total_cost = area * cost_per_acre

    profit = revenue - total_cost

    return jsonify({
        "success": True,
        "area": area,
        "total_yield": round(total_yield, 2),
        "revenue": round(revenue, 2),
        "cost": round(total_cost, 2),
        "profit": round(profit, 2)
    })


@app.route("/api/calendar")
def crop_calendar():

    calendar = [

        {
            "stage": "Land Preparation",
            "period": "Week 1",
            "action": "Prepare soil and remove weeds."
        },

        {
            "stage": "Sowing",
            "period": "Week 2",
            "action": "Use healthy and certified seeds."
        },

        {
            "stage": "Vegetative Growth",
            "period": "Weeks 3-6",
            "action": (
                "Monitor water, weeds, pests and nutrients."
            )
        },

        {
            "stage": "Flowering",
            "period": "Weeks 7-9",
            "action": (
                "Maintain appropriate moisture and nutrition."
            )
        },

        {
            "stage": "Harvest",
            "period": "Final Stage",
            "action": (
                "Harvest when crop reaches appropriate maturity."
            )
        }

    ]

    return jsonify({
        "success": True,
        "calendar": calendar
    })


@app.route("/api/field-health")
def field_health():

    field_data = [

        {
            "name": "North Field",
            "health": 91,
            "risk": "Low"
        },

        {
            "name": "East Field",
            "health": 76,
            "risk": "Medium"
        },

        {
            "name": "South Field",
            "health": 63,
            "risk": "High"
        },

        {
            "name": "West Field",
            "health": 84,
            "risk": "Low"
        }

    ]

    return jsonify({
        "success": True,
        "fields": field_data
    })


@app.route("/api/alerts")
def regional_alerts():

    alerts = [

        {
            "title": "Leaf Disease Risk",
            "severity": "Medium",
            "message": (
                "Humidity may increase fungal disease pressure."
            )
        },

        {
            "title": "Pest Monitoring",
            "severity": "Low",
            "message": (
                "Continue monitoring crop leaves."
            )
        },

        {
            "title": "Rainfall Advisory",
            "severity": "Medium",
            "message": (
                "Avoid unnecessary irrigation before rainfall."
            )
        }

    ]

    return jsonify({
        "success": True,
        "alerts": alerts
    })


if __name__ == "__main__":

    print()
    print("=" * 60)
    print("              AGRISHIELD AI")
    print("       Smart Agriculture Intelligence")
    print("=" * 60)
    print()
    print("Open in browser:")
    print("http://127.0.0.1:5000")
    print()
    print("Press CTRL+C to stop.")
    print()

    app.run(
        host="127.0.0.1",
        port=5000,
        debug=True
    )