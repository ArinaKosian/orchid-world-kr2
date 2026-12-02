fetch("./data/shop.json")
    .then(response => response.json())
    .then(data => {
        document.querySelector("#node_for_insert").innerHTML = data
            .map(product => `
                <li style="width: 300px" class="card d-flex flex-column m-2 p-3 text-center">

                    <img src="${product.img}" alt="${product.title}">

                    <h3>${product.title}</h3>

                    <p>${product.description}</p>

                    <p>Артикул: ${product.vendor_code}</p>

                    <p><b>${product.price} ₽</b></p>

                    <a href="order.html" class="btn btn-primary mt-auto">
                        Заказать
                    </a>

                </li>
            `)
            .join("");
    })
    .catch(error => console.error("Не удалось загрузить каталог:", error));