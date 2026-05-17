const menu = [
  {name: 'Margherita', price: 8},
  {name: 'Pepperoni', price: 10},
  {name: 'Hawaiian', price: 18},
  {name: 'Veggie', price: 9},
]

const cashInRegister = 100
const orderQueue = []

/**
 * Challenge: Add a utility function "addNewPizza" that takes a pizza object
 * and adds it the menu
 */

function addNewPizza(pizzaobj) {
  menu.push(pizzaobj)
}

/**
 * Challege: Write another utility function, placeorder, that takes a pizza name parameter and
 * 1. finds that pizza object in the menu
 * 2. adds the income to the cashRegister
 * pushes a new "order object" to the orderQueue
 *  (e.g {pizza: selected pizza from step1, state: "ordered"})
 * 4. returns  the new order object just incase we need it later.
 
 */