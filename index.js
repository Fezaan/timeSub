input1 = document.getElementById("time1");
input2 = document.getElementById("time2");
button = document.getElementById("subtractButton");
result = document.getElementById("result");

button.addEventListener("click", function() {
    const time1 = input1.value;
    const time2 = input2.value;

    if (time1 === "" || time2 === "") {
        result.textContent = "Please enter both times.";
        return;
    }

    // Parse the times
    const [hours1, minutes1] = time1.split(":").map(Number);
    const [hours2, minutes2] = time2.split(":").map(Number);

    // Convert to total minutes
    const totalMinutes1 = hours1 * 60 + minutes1;
    const totalMinutes2 = hours2 * 60 + minutes2;

    // Calculate the difference
    let difference;
    if (totalMinutes1 > totalMinutes2) {
        difference = totalMinutes2 - totalMinutes1 + 24 * 60; // Add 24 hours in minutes
    } else {
        difference = totalMinutes2 - totalMinutes1;
    }

    // Convert back to hours and minutes
    const hours = Math.floor(Math.abs(difference) / 60);
    const minutes = Math.abs(difference) % 60;

    // Display the result
    result.textContent = `The difference is ${hours} hours and ${minutes} minutes.`;
});