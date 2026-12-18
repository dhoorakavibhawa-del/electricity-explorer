// Check whether the light is ON or OFF
let lightOn = false;

// Function to control the light
function toggleLight() {

  // Change the current state
  lightOn = !lightOn;

  // Find HTML elements
  const bulb = document.getElementById("bulb");
  const switchButton = document.getElementById("switch");
  const status = document.getElementById("status");

  // If light is ON
  if (lightOn === true) {

    bulb.style.filter = "grayscale(0)";
    bulb.style.textShadow = "0 0 30px yellow";

    switchButton.textContent = "ON";
    switchButton.style.background = "green";

    status.textContent = "Light is ON 💡";

  }

  // If light is OFF
  else {

    bulb.style.filter = "grayscale(1)";
    bulb.style.textShadow = "none";

    switchButton.textContent = "OFF";
    switchButton.style.background = "#555";

    status.textContent = "Light is OFF";

  }
}
function changeVoltage(value) {

  // Display the selected voltage
  document.getElementById("voltageValue").textContent = value;

  // Find the bulb
  const bulb = document.getElementById("bulb");

  // Change brightness only when light is ON
  if (lightOn) {

    const brightness = 0.5 + (value / 100);

    bulb.style.filter =
      "grayscale(0) brightness(" + brightness + ")";

    bulb.style.textShadow =
      "0 0 " + (value / 2) + "px yellow";
  }
}
function calculateCurrent() {

  const voltage = Number(
    document.getElementById("voltage").value
  );

  const resistance = Number(
    document.getElementById("resistance").value
  );

  const current = voltage / resistance;

  document.getElementById("resistanceValue").textContent =
    resistance;

  document.getElementById("currentValue").textContent =
    current.toFixed(2) + " A";
}
