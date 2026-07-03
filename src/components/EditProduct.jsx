
import { useState, useEffect } from 'react'
import productService from '../services/productService'
import { useParams, useNavigate } from 'react-router-dom'
import './EditProduct.css'
import { Link } from 'react-router-dom'


function EditProduct() {

    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [stock, setStock] = useState('')

    const { id } = useParams()

    const navigate = useNavigate()

    const handleUpdate = async () => {

        try {

            const token = localStorage.getItem("token")

            await productService.update(
                id,
                {
                    name,
                    price: Number(price),
                    stock: Number(stock)
                },
                token
            )

            navigate("/")

        }
        catch (error) {

            console.log(error)

        }
    }

    useEffect(() => {

        productService
            .getById(id)
            .then(response => {



                const product = response.data.data

                setName(product.name)
                setPrice(product.price)
                setStock(product.stock)

            })
            .catch(error => {

                console.log(error)

            })

    }, [id])

    return (
        <div className='edit-product-container'>
            <label>Ürün Adı</label>

            <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />

            <label>Fiyat</label>

            <input
                type="number"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />

            <label>Stok</label>

            <input
                type="number"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
            />

            <button onClick={handleUpdate}>
                Güncelle
            </button>

            <Link to="/">
                <button className="back-button">
                    Ana Sayfaya Dön
                </button>
            </Link>

        </div>
    )
}

export default EditProduct