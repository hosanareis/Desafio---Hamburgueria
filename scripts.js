const list = document.querySelector('ul')
const buttonShowAll = document.querySelector('.show-all')
const buttonMapAll = document.querySelector('.map-all')
const sumAll = document.querySelector('.sum-all')
const filterAll = document.querySelector('.filter-all')

function formatCurrency(value) {
    const newValue = value.toLocaleString('pt-br', {
        style: 'currency', 
        currency: 'BRL',
    })

    return newValue
}

function showAll(produtsArray){
    let myLi = '' // reseta os dados que é mostrado na tela
    produtsArray.forEach((product) => {
        myLi += `
            <li>
                <img src=${product.src}>
                <p>${product.name}</p>
                <p class="item-price"> ${formatCurrency(product.price)}</p>
            </li>
        `
    })

    list.innerHTML = myLi
}
 /* 
 
 Spread Operator - ele verifica em uma lista que eu peço mudança em alguns itens, se eu sinalizar a mudança ele faz, o que eu não sinalizar ele mantém
__________________________________________________________________
 Seria assim, mas com o Spread Operator vou fazer como está baixo:
__________________________________________________________________
function mapAllItems() {
    const newPrices = menuOptions.map((product) => ({
      name: product.name,
      price: product.price * 0.9, //dar 10% de desconto
      vegan: product.vegan,
      src: product.src,
  })) */

  function mapAllItems() {
    const newPrices = menuOptions.map((product) => ({
      ...product,  
      price: product.price * 0.9, //dar 10% de desconto
  }))   
  showAll(newPrices)
}

function sumAllItems(){
    const totalValue = menuOptions.reduce((acc, curr )=> acc + curr.price, 0)

    list.innerHTML = `
        <li>
          <p> O valor total dos itens é ${formatCurrency(totalValue)} </p>  
        </li>
    `


    console.log(totalValue)
}

function filterAllItems (){
    const filterJusVegan = menuOptions.filter((product) => product.vegan) 
/* Se eu colocar a linha acima dessa forma: "const filterJusVegan = menuOptions.filter((product) => product.vegan === true)" 
também estaria certo, e se eu deixar do jeito que está ele entende, o JS é inteligente*/
    showAll(filterJusVegan)
}


buttonShowAll.addEventListener('click', ()=> showAll(menuOptions)) /* Quando passar um dado e ele não seja chamado automaticamente, só quando eu clico no botão, é só criar uma função anônima ('()=>') na frente  */
buttonMapAll.addEventListener('click', mapAllItems)
sumAll.addEventListener('click', sumAllItems)
filterAll.addEventListener('click', filterAllItems)