import React, {useState}  from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { ToastContainer } from 'react-toastify';
import { handleError, handleSuccess } from '../utils';

function Login() {

const [loginInfo, setLoginInfo] = useState({
    email:'',
    password:''
})

const navigate = useNavigate();
const handleChange = (e)=> {
    const { name, value } = e.target;
    console.log(name, value);
    const copyLoginInfo = {...loginInfo};
    copyLoginInfo[name] = value;
    setLoginInfo(copyLoginInfo);
}

const handleLogin = async (e) => {
    e.preventDefault();
    const { email, password } = loginInfo;
    if ( !email || !password) {
        return handleError(' name, email and password are required ')
    }
    try {
         const url = "http://localhost:8080/auth/login";
         const response = await fetch(url, {
            method: "POST",
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(loginInfo)
         });
         const result = await response.json();

         console.log('Result',result);
         const {success, message, jwtToken, name, error} = result;
         if (success) {
            console.log('Test 0')
            handleSuccess(message);
            localStorage.setItem('token', jwtToken);
            localStorage.setItem('loggedInUser', name);
            setTimeout(() => {
                navigate('/home')
         }, 1000)
        } else if (error){

            console.log('Test 1', error)
            // const details = error?.details[0].message;
            const details = error ? error : 'Login failed';
            handleError(details);
        } else if(!success){
            console.log('Test 2')


            handleError(message);
        }
         console.log(result);
    } catch (err) {
            console.log('Test 4', err)

        handleError(err);
    }
}
  return (
    <div  className='container'>
        <h1>Login</h1>
        <form onSubmit={handleLogin}>
            <div>
                <label htmlFor='email'>Email</label>
                <input
                onChange={handleChange}
                type='email'
                name='email'
                placeholder='Enter you email...'
                value={loginInfo.email}
                />
            </div>
            <div>
                <label htmlFor='password'>Password</label>
                <input
                onChange={handleChange}
                type='password'
                name='password'
                placeholder='Enter you password...'
                value={loginInfo.password}
                />
            </div>
            <button type='submit'>Signup</button>
            <span>Does't have an account ?
                <Link to="/signup">Login</Link>
            </span>
        </form>
      <ToastContainer />
    </div>
  )
}

export default Login
