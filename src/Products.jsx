function ProductCard({ name, price, inStock, onAdd }) {
  if(inStock==true){
    let status = "In stock";

  }else{
    let status = "Out of Stock";
  }
  return (
    <div>
      <h3>{name}</h3>
      <p>{price}</p>
      
      {/* instock coming into play */}
      <p>{status}</p>

      <button onClick={onAdd(name)}>Add</button>

      

      
      {/* Step 1: the name (h3) and the price (p) */}
      {/* Step 2: In stock or Out of stock */}
      {/* Step 3: the Add button */}
    </div>
  );
}

function ProductList({ products, onAdd }) {
  // Step 5: if there are no products, show "No products"
  return (
    <ul>
      {/* Step 4: one li with a ProductCard for each product */}
    </ul>
  );
}

export { ProductCard, ProductList };
