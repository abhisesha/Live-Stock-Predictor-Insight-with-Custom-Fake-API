export function getStockData(){
    return {
        name: "Abhisesha.AI",
        sym: "ETF",
        prices: (Math.random() * 3).toFixed(2),
        time: new Date().toLocaleTimeString()
    }
}