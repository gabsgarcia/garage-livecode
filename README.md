# Awesome Garage 🚗🚕🚙

Um projeto simples de HTML, CSS e JavaScript puro (sem framework) que consome a [Garage API do Le Wagon](https://github.com/lewagon/garage-api#wagon---garage-api-) pra listar e cadastrar carros. Feito pra estudar `fetch`, `async/await` e manipulação do DOM.

## Como rodar

Clone esse repo e depois rode:

```bash
serve
```

Isso vai abrir a `index.html` no navegador, que já carrega o `src/index.js`.

## Estrutura do projeto

```
index.html            → estrutura da página (form + lista de carros)
src/index.js           → toda a lógica: busca, renderiza e cadastra carros
stylesheets/style.css   → estilos
images/                 → imagens usadas nos cards e no layout
```

## O que o código faz

### 1. Busca os carros (`fetchAllCars`)

Assim que a página carrega, `fetchAllCars()` roda automaticamente e:
1. faz um `fetch` (GET) na API pra pegar todos os carros;
2. transforma a resposta em JSON com `response.json()`;
3. limpa a `.cars-list` (senão os carros duplicam se a função rodar de novo);
4. passa por cada carro com `forEach` e chama `insertCard(car)` pra desenhar o card dele na tela.

### 2. Cria o card do carro (`insertCard`)

Monta o HTML de um carro usando template literal (as crases `` ` ``) e injeta ele na `.cars-list` com `insertAdjacentHTML("beforeend", ...)`.

### 3. Adiciona um carro novo (`addCar`)

Quando o form (`.car-form`) é enviado:
1. `event.preventDefault()` evita o reload padrão da página;
2. `FormData` pega os valores dos inputs (`brand`, `model`, `plate`, `owner`) sem precisar de um `querySelector` pra cada um;
3. faz um `fetch` (POST) mandando esses dados como JSON pro back-end criar o carro;
4. pega o carro criado (a API devolve ele) e chama `insertCard(createdCar)` pra já mostrar na tela sem precisar recarregar tudo.

## API usada

Base URL: `https://garage.api.lewagon.com/garage/cars`

| Ação                | Método | O que faz                          |
|----------------------|--------|-------------------------------------|
| Listar carros        | GET    | retorna todos os carros da garagem  |
| Criar carro          | POST   | cria um carro novo com os dados enviados no `body` |

## Por que `insertAdjacentHTML` em vez de `innerHTML +=`?

`innerHTML +=` funciona, mas é ineficiente:

```js
// ❌ Ruim: a cada iteração o navegador destrói TODO o HTML existente e recria do zero
data.forEach((car) => {
    carsList.innerHTML += `<div>...</div>`
})
```

Toda vez que você faz `innerHTML +=`, o navegador:
1. lê todo o HTML que já existe;
2. destrói todos os elementos DOM atuais;
3. concatena o novo HTML;
4. recria tudo do zero;
5. re-renderiza a página inteira.

Se você tem 100 carros, isso acontece 100 vezes — muito desperdício, e também perde event listeners e estado dos elementos que já existiam.

`insertAdjacentHTML`, que é o que usamos em `insertCard`, resolve isso:

```js
// ✅ Bom: só adiciona o elemento novo, sem mexer no que já existe
carsList.insertAdjacentHTML("beforeend", carCard)
```

- não destrói os elementos que já estão lá;
- só adiciona o novo elemento no final (`"beforeend"`);
- mantém event listeners e estado do que já existia;
- muito mais rápido, principalmente com listas grandes.

Outra alternativa válida é montar toda a string primeiro e só depois setar o `innerHTML` uma única vez:

```js
// ✅ Também ok: concatena tudo na memória e insere de uma vez só
let html = ""
data.forEach((car) => {
    html += `<div>...</div>`
})
carsList.innerHTML = html
```

**Resumo:** `innerHTML =` substitui tudo de uma vez (ok se for só uma vez); `innerHTML +=` dentro de um loop é ruim (recria tudo a cada iteração); `insertAdjacentHTML` é a opção mais eficiente quando você só quer adicionar elementos novos.
