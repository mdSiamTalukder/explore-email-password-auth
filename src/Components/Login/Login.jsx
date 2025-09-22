import { sendPasswordResetEmail, signInWithEmailAndPassword } from 'firebase/auth';
import React, { useRef, useState } from 'react';
import { auth } from '../../firebase.init';
import { Link } from 'react-router';

const Login = () => {
    const [success, setSuccess] = useState(false)
    const [errorMessage, setErrorMessage] = useState('')
    const emailRef = useRef();

    const handleForgetPassword = () => {
        console.log(emailRef.current.value)
        const email = emailRef.current.value;

        setErrorMessage('')

        //send password reset email
        sendPasswordResetEmail(auth, email)
            .then(() => {
                alert('A password reset email is sent. Please check your email.')
            })
            .catch(error => {
                setErrorMessage(error.message)
            })
    }

    const handleLogin = e => {
        e.preventDefault()

        const email = e.target.email.value;
        const password = e.target.password.value;
        console.log(email, password)

        //reset
        setSuccess(false);
        setErrorMessage('');

        //login user
        signInWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result.user)
                if (!result.user.emailVerified) {
                    alert('Please verify your email address')
                }
                else {
                    setSuccess(true);
                }
            })
            .catch(error => {
                console.log(error.message)

                setErrorMessage(error.message)
            })

    }


    return (

        <div className="card bg-base-100 mx-auto mt-30 w-full max-w-sm shrink-0 shadow-2xl">
            <div className="card-body items-center ">
                <h1 className="text-5xl font-bold">Login now!</h1>

                <form onSubmit={handleLogin} className="fieldset">
                    <label className="label text-xl font-medium">Email</label>
                    <input type="email" name='email' ref={emailRef} className="input" placeholder="Email" />
                    <label className="label text-xl font-medium">Password</label>
                    <input type="password" name='password' className="input" placeholder="Password" />
                    <div onClick={handleForgetPassword}><a className="link link-hover text-xl font-medium">Forgot password?</a></div>
                    <button className="btn btn-neutral mt-4">Login</button>
                </form>

                <p>New to this website? Please ..
                    <Link className='text-blue-400 underline text-xl font-bold' to="/signup">Sing Up</Link></p>
                {
                    errorMessage && <p className='text-red-500'>{errorMessage}</p>
                }
                {
                    success && <p className='text-green-500'>User logged in successfully</p>
                }
            </div>
        </div>

    );
};

export default Login;

// const router = createBrowserRouter([
//   {
//     path: '/',
//     Component: Root, // Root layout component
//     children: [
//       { index: true, Component: Home } // Home as the index route
//     ]
//   }
// ])