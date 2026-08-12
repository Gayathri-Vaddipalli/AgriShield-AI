const imageInput =
    document.getElementById("cropImage");


function selectImage() {

    imageInput.click();
}


imageInput.addEventListener(
    "change",
    function () {

        const file = this.files[0];

        const fileName =
            document.getElementById("fileName");

        if (file) {

            fileName.textContent =
                "Selected: " + file.name;

        } else {

            fileName.textContent = "";

        }

    }
);


function scrollToAnalyzer() {

    document
        .getElementById("analyzer")
        .scrollIntoView({
            behavior: "smooth"
        });
}


function scrollToDashboard() {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}


/* -----------------------------------------
   CROP IMAGE ANALYSIS
----------------------------------------- */

async function analyzeCrop() {

    const file =
        imageInput.files[0];

    const result =
        document.getElementById("analysisResult");

    const cards =
        document.getElementById("resultCards");


    if (!file) {

        alert(
            "Please select a crop image first."
        );

        return;
    }


    result.classList.remove("hidden");


    cards.innerHTML = `
        <div class="result-card">
            <h3>🧠 AI Processing</h3>
            <p>
                Analyzing your crop image...
            </p>
        </div>
    `;


    const formData =
        new FormData();

    formData.append(
        "crop_image",
        file
    );


    try {

        const response =
            await fetch(
                "/api/analyze",
                {
                    method: "POST",
                    body: formData
                }
            );


        const data =
            await response.json();


        if (!data.success) {

            cards.innerHTML = `
                <div class="result-card">
                    <h3>❌ Error</h3>
                    <p>
                        ${data.message}
                    </p>
                </div>
            `;

            return;
        }


        const a =
            data.analysis;


        cards.innerHTML = `

            <div class="result-card">

                <h3>
                    🌱 Crop Health
                </h3>

                <p>
                    Health Score:
                    <strong>
                        ${a.crop_health}%
                    </strong>
                </p>

                <p>
                    Image Quality:
                    ${a.image_quality}
                </p>

            </div>


            <div class="result-card">

                <h3>
                    🦠 Disease Risk
                </h3>

                <p>
                    ${a.disease.name}
                </p>

                <p>
                    Confidence:
                    ${a.disease.confidence}%
                </p>

                <p>
                    Risk:
                    ${a.disease.risk}
                </p>

            </div>


            <div class="result-card">

                <h3>
                    🐛 Pest Risk
                </h3>

                <p>
                    ${a.pest.name}
                </p>

                <p>
                    Confidence:
                    ${a.pest.confidence}%
                </p>

                <p>
                    Risk:
                    ${a.pest.risk}
                </p>

            </div>


            <div class="result-card">

                <h3>
                    🧪 Nutrient Stress
                </h3>

                <p>
                    ${a.nutrient.name}
                </p>

                <p>
                    Confidence:
                    ${a.nutrient.confidence}%
                </p>

                <p>
                    Risk:
                    ${a.nutrient.risk}
                </p>

            </div>


            <div class="result-card">

                <h3>
                    🌦️ Climate Risk
                </h3>

                <p>
                    ${a.climate.risk}
                </p>

                <p>
                    ${a.climate.message}
                </p>

            </div>


            <div class="result-card">

                <h3>
                    🎯 Safe Action
                </h3>

                <p>
                    ${a.safe_action.status}
                </p>

                <p>
                    ${a.safe_action.window}
                </p>

                <p>
                    ${a.safe_action.reason}
                </p>

            </div>


            <div class="result-card">

                <h3>
                    💧 Irrigation
                </h3>

                <p>
                    ${a.irrigation.status}
                </p>

                <p>
                    ${a.irrigation.amount}
                </p>

                <p>
                    ${a.irrigation.reason}
                </p>

            </div>


            <div class="result-card">

                <h3>
                    💡 Recommendations
                </h3>

                <p>
                    ${a.recommendations.join("<br>")}
                </p>

            </div>


            <div class="result-card">

                <h3>
                    ⚠️ Important
                </h3>

                <p>
                    ${a.warning}
                </p>

            </div>

        `;

    }

    catch (error) {

        console.error(error);

        cards.innerHTML = `
            <div class="result-card">
                <h3>❌ Server Error</h3>
                <p>
                    Could not connect to AgriShield AI.
                </p>
            </div>
        `;

    }

}


/* -----------------------------------------
   IRRIGATION
----------------------------------------- */

async function calculateIrrigation() {

    const crop =
        document.getElementById("crop").value;

    const soil =
        document.getElementById("soilMoisture").value;

    const rainfall =
        document.getElementById("rainfall").value;

    const output =
        document.getElementById("irrigationResult");


    try {

        const response =
            await fetch(
                "/api/irrigation",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        crop:
                            crop,

                        soil_moisture:
                            soil,

                        rainfall:
                            rainfall

                    })
                }
            );


        const data =
            await response.json();


        output.innerHTML = `

            💧
            <strong>
                ${data.recommendation}
            </strong>

            <br>

            Recommended water:
            <strong>
                ${data.water_amount}
            </strong>

        `;

    }

    catch {

        output.textContent =
            "Unable to calculate irrigation.";

    }

}


/* -----------------------------------------
   PROFIT PREDICTOR
----------------------------------------- */

async function calculateProfit() {

    const area =
        document.getElementById("area").value;

    const yieldPerAcre =
        document.getElementById(
            "yieldPerAcre"
        ).value;

    const price =
        document.getElementById("price").value;

    const cost =
        document.getElementById("cost").value;


    const output =
        document.getElementById(
            "profitResult"
        );


    try {

        const response =
            await fetch(
                "/api/profit",
                {
                    method: "POST",

                    headers: {
                        "Content-Type":
                            "application/json"
                    },

                    body: JSON.stringify({

                        area:
                            area,

                        yield_per_acre:
                            yieldPerAcre,

                        price:
                            price,

                        cost:
                            cost

                    })
                }
            );


        const data =
            await response.json();


        output.innerHTML = `

            🌾 Total Yield:
            ${data.total_yield}

            <br>

            💵 Revenue:
            ₹${data.revenue.toLocaleString()}

            <br>

            💸 Cost:
            ₹${data.cost.toLocaleString()}

            <br>

            📈 Estimated Profit:
            <strong>
                ₹${data.profit.toLocaleString()}
            </strong>

        `;

    }

    catch {

        output.textContent =
            "Unable to calculate profit.";

    }

}


/* -----------------------------------------
   CROP CALENDAR
----------------------------------------- */

async function loadCalendar() {

    const container =
        document.getElementById(
            "calendar"
        );


    try {

        const response =
            await fetch(
                "/api/calendar"
            );


        const data =
            await response.json();


        container.innerHTML =
            data.calendar
                .map(item => `

                    <div class="calendar-card">

                        <small>
                            ${item.period}
                        </small>

                        <h3>
                            ${item.stage}
                        </h3>

                        <p>
                            ${item.action}
                        </p>

                    </div>

                `)
                .join("");

    }

    catch {

        container.innerHTML =
            "<p>Unable to load calendar.</p>";

    }

}


/* -----------------------------------------
   FIELD HEALTH
----------------------------------------- */

async function loadFieldHealth() {

    const container =
        document.getElementById(
            "fieldHealth"
        );


    try {

        const response =
            await fetch(
                "/api/field-health"
            );


        const data =
            await response.json();


        container.innerHTML =
            data.fields
                .map(field => `

                    <div class="field-card">

                        <h3>
                            🛰️ ${field.name}
                        </h3>

                        <p>
                            Health:
                            <strong>
                                ${field.health}%
                            </strong>
                        </p>

                        <div class="health-bar">

                            <div
                                class="health-fill"
                                style="
                                    width:
                                    ${field.health}%
                                "
                            ></div>

                        </div>

                        <p>
                            Risk:
                            ${field.risk}
                        </p>

                    </div>

                `)
                .join("");

    }

    catch {

        container.innerHTML =
            "<p>Unable to load field data.</p>";

    }

}


/* -----------------------------------------
   REGIONAL ALERTS
----------------------------------------- */

async function loadAlerts() {

    const container =
        document.getElementById(
            "alerts"
        );


    try {

        const response =
            await fetch(
                "/api/alerts"
            );


        const data =
            await response.json();


        container.innerHTML =
            data.alerts
                .map(alert => `

                    <div class="alert-card">

                        <h3>
                            🚨 ${alert.title}
                        </h3>

                        <span class="severity">
                            ${alert.severity}
                        </span>

                        <p>
                            ${alert.message}
                        </p>

                    </div>

                `)
                .join("");

    }

    catch {

        container.innerHTML =
            "<p>Unable to load alerts.</p>";

    }

}


/* -----------------------------------------
   VOICE ASSISTANT
----------------------------------------- */

function startVoiceAssistant() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;


    if (!SpeechRecognition) {

        alert(
            "Voice recognition is not supported by this browser."
        );

        return;
    }


    const recognition =
        new SpeechRecognition();


    const language =
        document.getElementById(
            "language"
        ).value;


    if (language === "te") {

        recognition.lang =
            "te-IN";

    }

    else if (language === "hi") {

        recognition.lang =
            "hi-IN";

    }

    else {

        recognition.lang =
            "en-IN";

    }


    recognition.start();


    recognition.onstart =
        function () {

            alert(
                "🎙️ Listening..."
            );

        };


    recognition.onresult =
        function (event) {

            const text =
                event
                    .results[0][0]
                    .transcript;


            alert(
                "You said:\n" + text
            );

        };


    recognition.onerror =
        function () {

            alert(
                "Voice recognition failed."
            );

        };

}


/* -----------------------------------------
   INITIAL LOAD
----------------------------------------- */

document.addEventListener(
    "DOMContentLoaded",
    function () {

        loadCalendar();

        loadFieldHealth();

        loadAlerts();

    }
);