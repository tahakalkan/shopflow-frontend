import { Link } from 'react-router-dom'

import './Navbar.css'

function Navbar(props) {

  const token = localStorage.getItem("token")

  const handleLogout = () => {

    localStorage.removeItem("token")

    window.location.reload()

  }

  return (
    <nav className="navbar">

      <h2>ShopFlow</h2>

      <div className="nav-links">

        <Link to="/">
          Ana Sayfa
        </Link>

        <Link to="/add-product">
          Ürün Ekle
        </Link>

      </div>

      <p>Toplam Ürün: {props.productCount}</p>

      {
        token
          ? <button onClick={handleLogout}>
            Çıkış Yap
          </button>
          : <Link to="/login">
            <button>Giriş Yap</button>
          </Link>
      }

    </nav>
  )
}

export default Navbar