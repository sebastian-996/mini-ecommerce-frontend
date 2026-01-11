import ProductItem from "./productItem"

function ProductList({ products, onAdd }) {
  return (
    <ul>
      {products.map(product => (
        <ProductItem
          key={product.id}
          product={product}
          onAdd={onAdd}
        />
      ))}
    </ul>
  )
}

export default ProductList
