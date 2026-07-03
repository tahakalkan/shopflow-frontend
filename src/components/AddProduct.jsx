import { useState } from 'react'
import productService from '../services/productService'
import { useNavigate } from 'react-router-dom'
import './AddProduct.css'
import { Link } from 'react-router-dom'


function AddProduct() {

    const [name, setName] = useState('')
    const [price, setPrice] = useState('')
    const [stock, setStock] = useState('')
    const navigate = useNavigate()
    const token = localStorage.getItem("token")



    const handleAddProduct = async () => {

        try {

            const response = await productService.add(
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


    return (
        <div className='add-product-container'>

            <h2>Ürün Ekle</h2>

            <input
                type="text"
                placeholder="Ürün Adı"
                value={name}
                onChange={(e) => setName(e.target.value)}
            />



            <input
                type="number"
                placeholder="Fiyat"
                value={price}
                onChange={(e) => setPrice(e.target.value)}
            />



            <input
                type="number"
                placeholder="Stok"
                value={stock}
                onChange={(e) => setStock(e.target.value)}
            />





            <button onClick={handleAddProduct}>
                Ürün Ekle
            </button>

            <Link to="/">
                <button className="back-button">
                    Ana Sayfaya Dön
                </button>
            </Link>

        </div>
    )
}

export default AddProduct