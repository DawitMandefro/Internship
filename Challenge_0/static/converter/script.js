async function convertNumber() {

    const number = document.getElementById("number").value;

    if (number === "") {
        alert("Please enter a number.");
        return;
    }

    if (Number(number) <= 0) {
        alert("Please enter a positive number.");
        return;
    }

    try {

        const response = await fetch("/converter/convert", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                number: Number(number)
            })

        });

        const data = await response.json();

        document.getElementById("answer").textContent = data.geez;

    }

    catch (error) {

        console.error(error);

        alert("Unable to connect to the server.");

    }

}