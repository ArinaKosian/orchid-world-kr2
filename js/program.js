fetch("./data/program.json")
    .then(response => response.json())
    .then(({ program, people }) => {

        document.querySelector("#program-title").textContent = program.title;

        document.querySelector("#program-description").textContent = program.description;

        document.querySelector("#program-details").textContent = program.details;

        document.querySelector("#programUrl").href = program.programUrl;

        document.querySelector("#people-list").innerHTML = people
            .map(person => `
                <div style="width: 300px" class="card d-flex flex-column m-2 p-3 text-center">

                    <img style="width: 220px; height: 280px; object-fit: cover"
                         class="align-self-center mb-3"
                         src="${person.photo}"
                         alt="${person.name}">

                    <h5>${person.role}</h5>

                    <h6>${person.name}</h6>

                    <p>${person.email}</p>

                    ${person.role === "Студент программы" ? `
                        <p>${person.note}</p>
                        <a href="${person.kr1Url}" target="_blank">Контрольная работа №1</a>
                        <a href="${person.kr2Url}" target="_blank">Контрольная работа №2</a>
                    ` : `
                        <a href="${person.siteUrl}" target="_blank">Личная страница на сайте ВШЭ</a>
                    `}

                </div>
            `)
            .join("");
    })
    .catch(error => console.error("Не удалось загрузить данные:", error));