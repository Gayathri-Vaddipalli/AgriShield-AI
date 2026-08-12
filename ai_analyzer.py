from PIL import Image


def analyze_crop_image(image_path):

    # -------------------------------------------------
    # IMAGE QUALITY CHECK
    # -------------------------------------------------

    try:

        image = Image.open(image_path)

        width, height = image.size

        if width < 200 or height < 200:

            image_quality = "Low"

        elif width < 500 or height < 500:

            image_quality = "Average"

        else:

            image_quality = "Good"

    except Exception:

        image_quality = "Unknown"


    # -------------------------------------------------
    # PROTOTYPE AI DECISION ENGINE
    # -------------------------------------------------
    #
    # This is intentionally a prototype.
    #
    # A production application should replace this
    # section with a validated ML model.
    # -------------------------------------------------

    crop_health = 76

    disease = {
        "name": "Possible Leaf Spot",
        "confidence": 78,
        "risk": "Medium"
    }

    pest = {
        "name": "No strong pest signal",
        "confidence": 71,
        "risk": "Low"
    }

    nutrient = {
        "name": "Possible mild nutrient stress",
        "confidence": 65,
        "risk": "Low"
    }

    climate = {
        "risk": "Moderate",
        "score": 42,
        "message": (
            "High humidity and rainfall can increase "
            "crop disease pressure."
        )
    }

    safe_action = {
        "status": "Recommended",
        "window": "Tomorrow 06:00 - 09:00",
        "reason": (
            "Prototype weather window. Verify local "
            "weather before field treatment."
        )
    }

    irrigation = {
        "status": "Moderate irrigation",
        "amount": "18-22 mm",
        "reason": (
            "Avoid excessive irrigation when rainfall "
            "is expected."
        )
    }

    recommendations = [

        "Inspect both sides of affected leaves.",

        "Check soil moisture before irrigation.",

        "Monitor nearby plants for symptom spread.",

        "Avoid unnecessary chemical treatment.",

        "Capture another image after 24-48 hours.",

        "Consult a qualified agronomist for treatment decisions."

    ]

    return {

        "image_quality": image_quality,

        "crop_health": crop_health,

        "disease": disease,

        "pest": pest,

        "nutrient": nutrient,

        "climate": climate,

        "safe_action": safe_action,

        "irrigation": irrigation,

        "recommendations": recommendations,

        "warning": (
            "Prototype AI result. This result is not a "
            "confirmed crop diagnosis."
        )

    }