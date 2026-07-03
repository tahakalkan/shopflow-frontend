import Navbar from './Navbar'
import ProductCard from './ProductCard'

function Home({ products, onDelete }) {

  return (
    <div>

      <Navbar productCount={products.length} />

      <div className="products-container">

        {
          products.map(product => (
            <ProductCard
              key={product.id}
              id={product.id}
              name={product.name}
              price={product.price}
              onDelete={onDelete}
            />
          ))
        }

      </div>

    </div>
  )
}

export default Home