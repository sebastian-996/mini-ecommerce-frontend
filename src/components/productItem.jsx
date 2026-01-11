function ProductItem({ product, onAdd }) {
  return (
    <li>
      <span>
        <strong>{product.name}</strong> - ${product.price}
      </span>
      <button onClick={() => onAdd(product)}>
        Agregar
      </button>
    </li>
  )
}

export default ProductItem
