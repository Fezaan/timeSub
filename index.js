const input1 = document.getElementById("time1");
const input2 = document.getElementById("time2");
const button = document.getElementById("subtractButton");
const result = document.getElementById("result");

button.addEventListener("click", async () => {
  const time1 = input1.value;
  const time2 = input2.value;

  if (time1 === "" || time2 === "") {
    result.textContent = "Please enter both times.";
    return;
  }

  try {
    const response = await fetch("/api/subtract", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        time1,
        time2,
      }),
    });

    const data = await response.json();
    console.log(data);
    if (!response.ok) {
      result.textContent = data.error;
      return;
    }

    result.textContent = data.message;
  } catch (error) {
    console.error(error);
    result.textContent = "Something went wrong.";
  }
});
