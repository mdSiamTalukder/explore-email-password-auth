import { createUserWithEmailAndPassword, sendEmailVerification } from 'firebase/auth';
import React, { useState } from 'react';
import { auth } from '../../firebase.init';
import { FaEye, FaEyeSlash } from 'react-icons/fa';
import { Link } from "react-router-dom";

const SingUP = () => {

    const [success, setSuccess] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const handleSingUp = e => {
        e.preventDefault();
        const email = e.target.email.value;
        const password = e.target.password.value;
        const terms = e.target.terms.checked;
        console.log(email, password, terms)

        setSuccess(false)
        setErrorMessage('')

        if(!terms){
            setErrorMessage('Please Accept Our Terms ans Conditions')
            return;
        }

        //password validate
        const passwordExp = /(?=.*\d)(?=.*[a-z])(?=.*[A-Z]).{8,}/;
        if (passwordExp.test(password) === false) {
            setErrorMessage('Password must have one lowercase, one uppercase, one digit and 6 characters or longer.')
            return;
        }


        //  create user
        createUserWithEmailAndPassword(auth, email, password)
            .then(result => {
                console.log(result)
              

                //email verify
                sendEmailVerification(auth.currentUser)
                .then(() =>{
                      setSuccess(true);
                      alert('We sent tou a verification email. Please check your email')
                })
            })
            .catch(error => {
                console.log(error)
                setErrorMessage(error.message)
            })

    }

    return (
        <div className="hero bg-base-200 min-h-screen">
            <div className="hero-content  lg:flex-col-reverse border">

                <div className="card bg-base-100 w-[400px] max-w-sm shrink-0 shadow-2xl">
                    <div className="card-body">
                        <form onSubmit={handleSingUp} className="fieldset">
                            <label className="label font-bold text-xl">Name</label>
                            <label className="label font-bold text-xl">Photo URL</label>
                            <label className="label font-bold text-xl">Email</label>
                            <input type="text" name='Name' className="input" placeholder="Your Name" />
                            <input type="text" name='photo' className="input" placeholder="Photo URL" />
                            <input type="email" name='email' className="input" placeholder="Email" />
                            <label className="label text-xl font-bold">Password</label>
                            <div className='relative'>
                                <input
                                    type={showPassword ? 'text' : 'password'}
                                    name='password'
                                    className="input"
                                    placeholder="Password" />
                                <button
                                    onClick={() => { setShowPassword(!showPassword) }}
                                    className='btn btn-xs absolute mt-[8px] right-[25px]'>
                                    {
                                        showPassword ? <FaEyeSlash></FaEyeSlash> : <FaEye></FaEye>
                                    }
                                </button>
                            </div>
                            <div><a className="link link-hover text-lg	 font-bold">Forgot password?</a></div>
                            <label className="label mt-2">
                                <input type="checkbox" name='terms' className="checkbox" />
                                Accept Terms and Conditions
                            </label>
                            <br />
                            <button className="btn btn-neutral mt-4">SingUP</button>
                        </form>
                        <p>Already have an account? <Link className="text-blue-400 underline text-xl font-medium" to="/login">Login</Link> </p>
                        {
                            errorMessage && <p className='text-red-600 text-xl font-bold'>{errorMessage}</p>
                        }
                        {
                            success && <p className='text-green-500 text-xl font-bold'>User has created successfully</p>
                        }
                    </div>
                </div>
                {/* --------------- */}
                <div className="text-center lg:text-left">
                    <h1 className="text-4xl font-bold">SingUp Now!</h1>

                </div>
            </div>
        </div>
    );
};

export default SingUP;