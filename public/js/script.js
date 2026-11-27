
// ======================================
// TRIPCARE - JAVASCRIPT
// ======================================

document.addEventListener("DOMContentLoaded", () => {

    console.log("Welcome to TripCare!");

    // Smooth navigation
    const navigationLinks = document.querySelectorAll('a[href^="#"]');

    navigationLinks.forEach(link => {
        link.addEventListener("click", event => {
            const targetId = link.getAttribute("href");

            if (!targetId || targetId === "#") {
                return;
            }

            const target = document.querySelector(targetId);

            if (target) {
                event.preventDefault();
                target.scrollIntoView({ behavior: "smooth" });
            }
        });
    });

    // Treatment price comparison
    const treatmentSelect = document.getElementById("treatment-select");
    const comparisonResults = document.getElementById("comparison-results");

    const treatmentPrices = {
        dental: [
            { country: "🇺🇸 United States", price: "$3,000" },
            { country: "🇪🇬 Egypt", price: "$900" },
            { country: "🇹🇷 Turkey", price: "$1,200" }
        ],

        hair: [
            { country: "🇺🇸 United States", price: "$8,000" },
            { country: "🇪🇬 Egypt", price: "$2,000" },
            { country: "🇹🇷 Turkey", price: "$2,500" }
        ],

        eye: [
            { country: "🇺🇸 United States", price: "$4,000" },
            { country: "🇪🇬 Egypt", price: "$1,000" },
            { country: "🇹🇷 Turkey", price: "$1,500" }
        ]
    };

    function updateComparison() {
        if (!treatmentSelect || !comparisonResults) {
            return;
        }

        const prices = treatmentPrices[treatmentSelect.value];

        if (!prices) {
            return;
        }

        comparisonResults.replaceChildren();

        prices.forEach(item => {
            const row = document.createElement("tr");
            const countryCell = document.createElement("td");
            const priceCell = document.createElement("td");

            countryCell.textContent = item.country;
            priceCell.textContent = item.price;

            row.appendChild(countryCell);
            row.appendChild(priceCell);

            comparisonResults.appendChild(row);
        });
    }

    if (treatmentSelect) {
        treatmentSelect.addEventListener("change", updateComparison);
        updateComparison();
    }

    // Submit consultation form to the server
    const consultationForm = document.getElementById("consultation-form");
    const formMessage = document.getElementById("form-message");

    if (consultationForm && formMessage) {
        consultationForm.addEventListener("submit", async event => {
            event.preventDefault();

            if (!consultationForm.checkValidity()) {
                consultationForm.reportValidity();
                return;
            }

            const formData = {
                name: document.getElementById("patient-name").value.trim(),
                email: document.getElementById("patient-email").value.trim(),
                treatment: document.getElementById("requested-treatment").value,
                country: document.getElementById("preferred-country").value,
                message: document.getElementById("patient-message").value.trim()
            };

            const submitButton = consultationForm.querySelector('button[type="submit"]');

            submitButton.disabled = true;
            submitButton.textContent = "Submitting...";
            formMessage.textContent = "";

            try {
                const response = await fetch("/api/consultations", {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify(formData)
                });

                const result = await response.json();

                if (!response.ok) {
                    throw new Error(result.message || "Unable to submit your request.");
                }

                formMessage.textContent = "Your consultation request was submitted successfully!";
                formMessage.style.color = "#176b78";

                consultationForm.reset();

            } catch (error) {
                formMessage.textContent =
                    error.message || "Something went wrong. Please try again.";

                formMessage.style.color = "#b42318";

            } finally {
                submitButton.disabled = false;
                submitButton.textContent = "Submit Request";
            }
        });
    }

});
