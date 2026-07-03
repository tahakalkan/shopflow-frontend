import './ProductCard.css'
import { useNavigate } from 'react-router-dom'


function ProductCard(props) {

  const navigate = useNavigate()




  return (
    <div className='product-card'>
      <h3>{props.name}</h3>

      <p>{props.price} TL</p>

      <div className="button-group">

        <button>
          Sepete Ekle
        </button>

        <button
          onClick={() =>
            navigate(`/edit-product/${props.id}`)
          }
        >
          Düzenle
        </button>

        <button onClick={() => props.onDelete(props.id)}>
          Sil
        </button>

      </div>
    </div>
  )
}

export default ProductCard