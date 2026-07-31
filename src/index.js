// teste de coneção
console.log("conectado")

// url da API
// esse é o endereço que vamos usar pra buscar e criar carros (é tipo o "banco de dados" da nossa garagem)
const garegeUrl = "https://garage.api.lewagon.com/garage/cars"

// LOCAL DOS CARROS NO HTML
// querySelector pega o elemento pela classe .cars-list (tipo um getElementById, mas por classe)
const carsList = document.querySelector(".cars-list")
console.log("carsList:", carsList)

// CRIAR O CARD DO CARRO
// recebe um carro e monta o HTML dele com template literal (as crases ``, que permitem ${variavel} dentro da string)
const insertCard = (car) => {
    const carCard =  `<div class="car">
        <div class="car-image">
            <img src="images/car.png" />
        </div>
        <div class="car-info">
            <h4>${car.brand} ${car.model}</h4>
            <p><strong>Owner:</strong>${car.owner}</p>
            <p><strong>Plate:</strong>${car.plate}</p>
        </div>
    </div>`

    // adiciona o card no final da lista sem recriar os que já existem (ver README pra entender o porquê)
    carsList.insertAdjacentHTML("beforeend", carCard)

}

// BUSCAR OS CARROS

// async porque precisamos esperar (await) a API responder antes de continuar
const fetchAllCars = async () => {
    const response = await fetch(garegeUrl);
    const data = await response.json()
    console.log("data:", data)

    // limpa a lista antes de renderizar de novo, senão os carros ficam duplicados
    carsList.innerHTML = ""
    // forEach passa por cada carro do array e cria um card pra cada um
    data.forEach((car) => {
        console.log("car:", car)
        insertCard(car)
    })
}


// ADICIONAR UM NOVO CARRO

// peguei o form
const carForm = document.querySelector(".car-form")

// adicionar o carro
const addCar = async (event) => {
    // preventDefault evita o reload automático da página ao enviar o form
    event.preventDefault();
    // FormData lê todos os inputs do form de uma vez, sem precisar de um querySelector pra cada campo
    const formData = new FormData(carForm)
    const newCar = {
        brand: formData.get("brand"),
        model: formData.get("model"),
        plate: formData.get("plate"),
        owner: formData.get("owner"),
    }; // PEGA OS DADOS DO FORMULARIO

    // cria como sera o request
    const requestDetails = {
        method: "POST",
        headers: { "Content-Type": "application/json" }, // avisa a API que o body é um JSON
        body: JSON.stringify(newCar), // body precisa ser string, por isso o JSON.stringify
    }

    // manda a requisição pra API criar o carro, passando os requestDetails como segundo argumento do fetch
    const response = await fetch(garegeUrl, requestDetails);
    const createdCar = await response.json() // CRIA O CARRO NA API

    console.log("createdCar:", createdCar)

    insertCard(createdCar) // INSERE O NOVO CARRO CRIADO

}

// eventlistener no botão
// dispara addCar toda vez que o form for enviado (evento "submit")
carForm.addEventListener("submit", addCar)


// já busca os carros existentes assim que o script carrega
fetchAllCars();
