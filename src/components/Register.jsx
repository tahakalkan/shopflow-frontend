import './Register.css'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import authService from '../services/authService'
import { Link } from 'react-router-dom'


function Register() {

    const [username, setUsername] = useState('')

    const [email, setEmail] = useState('')

    const [password, setPassword] = useState('')

    const navigate = useNavigate()

    const handleAddRegister = async () => {

        try {
            const response = await authService.register(
                {
                    username,
                    email,
                    password
                }
            )



            navigate("/")
        }
        catch (error) {

            console.log(error)

        }
    }






    return (

        <div className='login-container'>

            <h2>Kayıt Ol</h2>


            <input
                type="text"
                placeholder="Kullanıcı Adı"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
            />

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


            <button onClick={handleAddRegister}>
                Kayıt Ol
            </button>

            <p className="login-text">
                Zaten hesabın var mı?
            </p>

            <Link to="/login">
                <button className="login-button">
                    Giriş Yap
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
export default Register


