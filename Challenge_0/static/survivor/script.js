async function solveJosephus() {

    const n = document.getElementById("n").value;
    const k = document.getElementById("k").value;

    if (n === "" || k === "") {
        alert("Please enter both N and K.");
        return;
    }

    if (Number(n) <= 0 || Number(k) <= 0) {
        alert("N and K must be greater than zero.");
        return;
    }

    try {

        const response = await fetch("/survivor/solve", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                n: Number(n),
                k: Number(k)
            })

        });

        const data = await response.json();

        document.getElementById("answer").textContent = data.survivor;

    }
    catch (error) {

        console.error(error);

        alert("Unable to connect to the server.");

    }

}