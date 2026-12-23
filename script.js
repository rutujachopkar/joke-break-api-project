"use strict";

const jokeButton = document.getElementById("fetch-joke");
const jokeArea = document.getElementById("joke-area");
const message = document.getElementById("message");

const apiAddress =
    "https://v2.jokeapi.dev/joke/Any?type=twopart&safe-mode";

function displayJoke(data) {

    const category = document.createElement("p");
    category.className = "joke-category";
    category.textContent = data.category;

    const setup = document.createElement("p");
    setup.className = "joke-setup";
    setup.textContent = data.setup;

    const punchline = document.createElement("p");
    punchline.className = "joke-punchline";
    punchline.textContent = data.delivery;

    jokeArea.replaceChildren(category, setup, punchline);
}

async function fetchJoke() {

    jokeButton.disabled = true;
    jokeButton.textContent = "Loading...";
    message.textContent = "";

    try {

        const response = await fetch(apiAddress);

        if (!response.ok) {
            throw new Error("API request failed: " + response.status);
        }

        const result = await response.json();

        if (result.error) {
            throw new Error(result.message || "API returned an error.");
        }

        if (!result.setup || !result.delivery) {
            throw new Error("Joke data is incomplete.");
        }

        displayJoke(result);

    } catch (error) {

        message.textContent =
            "Unable to load joke. Please try again.";

        console.error("API Error:", error);

    } finally {

        jokeButton.disabled = false;
        jokeButton.textContent = "Get a Random Joke ↗";

    }
}

jokeButton.addEventListener("click", fetchJoke);