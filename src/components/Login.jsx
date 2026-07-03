import { useState } from 'react'
import authService from '../services/authService'
import './Login.css'
import { Link } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'



function Login() {

    const [email, setEmail] = useState('')

    const [password, setPassword] = useState('')

    const navigate = useNavigate()

    const handleLogin = async () => {

        try {

            const response = await authService.login({
                email,
                password
            })



            localStorage.setItem(
                "token",
                response.data.data
            )

            navigate("/")

        }
        catch (error) {

            console.log(error)

        }
    }

    return (
        <div className='login-container'>

            <h2>Giriş Yap</h2>

            <input
                type="text"
                placeholder="E-posta"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
            />



            <input
                type="password"
                placeholder="Şifre"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
            />



            <button onClick={handleLogin}>
                Giriş Yap
            </button>


            <Link to="/register">
                <button className="register-button">
                    Kayit Ol
                </button>
            </Link>

            <Link to="/">
                <button className="back-button">
                    Ana Sayfaya Dön
                </button>
            </Link>








        </div>
    )
}

export default Login