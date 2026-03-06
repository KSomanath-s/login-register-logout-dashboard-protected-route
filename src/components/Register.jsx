import React, { useState } from 'react'
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { registerUser } from '../redux/authSlice';
import { Eye, EyeOff } from 'lucide-react';

const Register = () => {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const handleEmail = (e) => {
        setEmail(e.target.value);
    }

    const handlePassword = (e) => {
        setPassword(e.target.value);
    }

    const handleUser = () => {
        if(!email || !password){
            alert("Please enter email and password")
            return;
        }

        dispatch(registerUser({ email, password }))
        console.log(email, password)
        alert("User Registered");
        navigate('/')
    }
    // Show Password
    const togglePassword = () => {
        setShowPassword(!showPassword)
    }


    return (
        <div className='py-5'>
            <div>
                <h2 className='text-center'>Register</h2>
                <div className='pb-2'>
                    <input
                        type="email"
                        value={email}
                        onChange={handleEmail}
                        placeholder='Enter Email'
                        className='py-1 border-2 border-gray-500 w-full p-1 rounded '
                    />
                </div>
                <div className='relative'>
                    <div>
                        <input
                            type={showPassword ? 'text' : "password"}
                            value={password}
                            onChange={handlePassword}
                            placeholder='Enter Passworld'
                            className='py-1 border-2 border-gray-500 w-full p-1 rounded '
                        />
                    </div>
                    <div className='absolute right-0 top-2 flex'>

                        {
                            showPassword ? (
                                <Eye
                                    className='cursor-pointer'
                                    onClick={togglePassword}
                                />
                            ) : (
                                <EyeOff
                                    className='cursor-pointer'
                                    onClick={togglePassword}
                                />
                            )
                        }



                    </div>
                </div>
            </div>
            <div className='py-2'>
                <button
                    className='py-2 w-full bg-blue-500 rounded text-white'
                    type='button'
                    onClick={handleUser}
                >
                    Register
                </button>
            </div>
        </div>
    )
}

export default Register