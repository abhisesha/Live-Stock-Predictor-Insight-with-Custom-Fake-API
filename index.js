import { getStockData } from "./fakeAPI.js";

function updatedStocks(){
    const stocks = getStockData()

    document.getElementById("name_j").innerHTML =
        `<h1> Name: ${stocks.name} </h1>`
    document.getElementById("sys_j").innerHTML =
        `<h1> System: ${stocks.sym} </h1>`
    
        if (stocks.prices >= 2){
        document.getElementById("price_j").innerHTML =
        `<h1> System: ${stocks.prices} ⬆️ </h1>`
        }
        else if (stocks.prices > 1.01 && stocks.prices <= 1.99){
        document.getElementById("price_j").innerHTML =
        `<h1> System: ${stocks.prices}  ⇄  </h1>`
        }
        else if (stocks.prices < 1){
            document.getElementById("price_j").innerHTML =
            `<h1> System: ${stocks.prices}🔻 </h1>`
        }

    document.getElementById("time_j").innerHTML =
        `<h1> Time: ${stocks.time} </h1>`
}


setInterval(updatedStocks, 1000);
