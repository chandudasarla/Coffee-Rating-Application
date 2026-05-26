async function loadCoffee() {

    const response =
        await fetch('/get_coffee');

    const coffees =
        await response.json();

    const container =
        document.getElementById(
            'coffeeList'
        );

    container.innerHTML = '';

    coffees.forEach(coffee => {

        container.innerHTML += `
            <div class="item">

                <h3>${coffee[1]}</h3>

                <p>
                    Votes:
                    ${coffee[2]}
                </p>

                <button
                onclick="voteCoffee(${coffee[0]})">
                    Vote
                </button>

            </div>
        `;
    });
}


async function voteCoffee(id) {

    await fetch(`/vote/${id}`);

    loadCoffee();
}

loadCoffee();
