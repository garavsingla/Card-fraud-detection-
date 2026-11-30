const featureNames = ["Time", ...Array.from({ length: 28 }, (_, i) => `V${i + 1}`), "Amount"];
const fields = document.getElementById("fields");
const form = document.getElementById("prediction-form");
const result = document.getElementById("result");
const submitButton = document.getElementById("submit-button");

for (const name of featureNames) {
  const label = document.createElement("label");
  label.textContent = name;
  const input = document.createElement("input");
  input.type = "number";
  input.step = "any";
  input.name = name;
  input.value = "0";
  input.required = true;
  input.setAttribute("aria-label", name);
  label.appendChild(input);
  fields.appendChild(label);
}

form.addEventListener("reset", () => {
  result.className = "result hidden";
  result.textContent = "";
});

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  submitButton.disabled = true;
  submitButton.textContent = "Checking...";
  result.className = "result";
  result.textContent = "Sending transaction features to the model...";
  const features = Object.fromEntries(featureNames.map(name => [
    name, Number(form.elements[name].value)
  ]));
  try {
    const response = await fetch("/predict", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ features })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || "Prediction failed.");
    const probability = data.fraud_probability == null
      ? "Not available"
      : `${(data.fraud_probability * 100).toFixed(2)}%`;
    result.className = data.prediction === 1 ? "result fraud" : "result";
    result.innerHTML = "";
    const title = document.createElement("strong");
    title.textContent = data.result;
    const detail = document.createElement("div");
    detail.textContent = `Estimated fraud probability: ${probability}`;
    result.append(title, detail);
  } catch (error) {
    result.className = "result fraud";
    result.textContent = error.message;
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Check transaction";
  }
});
