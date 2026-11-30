function showItemsInBasketTemplate(basketIndex) {
    const item = basketItem[basketIndex];
    return `<div class = "addedDish" id="${item}">
                            <div>
                            <p>${itemAmounts[basketIndex]} X ${basketItem[basketIndex]}</p>
                            </div>
                            <div class= "priceAmount">
                            <div class= "amount">
                            <button type="button" onclick="decreaseAmount('${item}')">
                                ${itemAmounts[basketIndex] === 1 ? '<img src="./assets/img/delete.svg" alt="">' : "-"}
                            </button>
                            <p id="${item}_${itemAmounts[basketIndex]}">${itemAmounts[basketIndex]}</p>
                            <button onclick="increaseAmount('${item}')">+</button>
                            </div>
                            <p>${basketItemPrice[basketIndex]}€</p>
                            </div>
                            </div>`
}

function showMenuTemplate(index, categoryKey, subIndex, price) {
    return `<div class="subMenuWrapper">
                                    <div class= "subMenu">
                                    <div class="subMenuDesc">
                                    <h4>${myDishes[index][categoryKey][subIndex].name}</h4>
                                    <p>${myDishes[index][categoryKey][subIndex].description}</p>
                                    </div>
                                    <div class= "subMenuPrice">
                                    <h4>${price}</h4>
                                    <button class= "subMenuButton" id= "button_${index}_${subIndex}" onclick="addToBasket(${index},${subIndex})">
                                    Add to basket</button>
                                    </div>  
                                </div>`
}

function showBasketTemplate(basketItems, formattedSubtotal, deliveryFee, formattedTotal) {

    return `<div class="basketHeading"><p>Your Basket</p></div>
            <div class="basketItems">${basketItems}</div>
            <div class="totalPrice">
                <div class="sumPrice">
                    <div class="subTotal">
                        <p>Subtotal</p><p>${formattedSubtotal}€</p>
                    </div>
                    <div class="shipping">
                        <p>Delivery fee</p><p>${deliveryFee}€</p>
                    </div>
                    <hr>
                    <div class="total">
                        <p>Total</p><p>${formattedTotal}€</p>
                    </div>
                    <div class="buyNowDiv">
                    <button class="buyNow" onclick="renderOrderConfirmation()">Buy Now (${formattedTotal}€)</button>
                    </div>
                </div>
            </div>`;
}

function showDialogTemplate() {
    return `<dialog id="showConfirmation" class= "confimrationDialog">
                            <button type="button" class="closeButton" aria-label="Close confirmation"
                                onclick="closeDialog()"></button>
                            <section>
                            <div><img src= "./assets/img/delivery.png"></div>
                            <h5>Order confirmed!</h5>
                            <p>Your food is on the way!</p></section></dialog>`;
}

