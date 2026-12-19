let items = [{ id: 1, name: "Bread", price: 5, qty: 2, inStock: true },
    { id: 2, name: "Coke", price: 10, qty: 3, inStock: true },
{ id: 3, name: "Water", price: 2, qty: 5, inStock: true },
{ id: 4, name: "Sushi", price: 50, qty: 1, inStock: true }]

function totalPrice(items) {
    let total = 0;
    for(let i=0; i<items.length; i++){
        total = total+((items[price][i])*(items[qty][i]))
    }
    return total;

}

function inStock(items) {
    let new_list = []
    for(let i=0; i<items.length; i++){
        if((items[inStock][i])==true){
            new_list.push(items[name][i])
        }else{
            continue
        }
        
    }
    return new_list;
    


}

function findById(items, id) {
    for(let i=0; i<items.length; i++){
        if((items[id][i])==id){
            console.log(items[name][i]);
            return (items[name][i]);
        }else{
            console.log("Undefined")
        }
    }
    



}

function names(items) {
    for(let i=0; i<items.length; i++){
        console.log(items[names][i])
    }
    


}

function sortByPrice(items) {
    

}

export { totalPrice, inStock, findById, names, sortByPrice };
