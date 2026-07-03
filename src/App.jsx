import { useState, useEffect } from 'react'
import productService from "./services/productService";
import ProductCard from './components/ProductCard'
import './App.css'
import Navbar from './components/Navbar'
import Login from './components/Login'
import { Routes, Route } from 'react-router-dom'
import Home from './components/Home'
import AddProduct from './components/AddProduct'
import EditProduct from './components/EditProduct'
import ProtectedRoute from './components/ProtectedRoute'
import Register from "./components/Register"

function App() {

  const [products, setProducts] = useState([])

  useEffect(() => {

    productService
      .getAll()
      .then(response => {



        setProducts(response.data.data)

      })
      .catch(error => {

        console.log(error)

      })

  }, [])


  const handleDelete = async (id) => {

    try {

      const token = localStorage.getItem("token")

      await productService.delete(
        id,
        token
      )

      setProducts(
        products.filter(product => product.id !== id)
      )

    }
    catch (error) {

      console.log(error)

    }
  }

  return (
    <Routes>

      <Route
        path="/"
        element={<Home
          products={products}
          onDelete={handleDelete}
        />}
      />

      <Route
        path="/add-product"
        element={
          <ProtectedRoute>
            <AddProduct />
          </ProtectedRoute>
        }
      />

      <Route
        path="/edit-product/:id"
        element={
          <ProtectedRoute>
            <EditProduct />
          </ProtectedRoute>
        }
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/register"
        element={<Register />}
      />



    </Routes>
  )
}

export default App