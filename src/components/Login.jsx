import React, { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux';
import { loginUser } from '../redux/authSlice';
import { Link, useNavigate } from 'react-router-dom';
import { Eye, EyeOff } from 'lucide-react';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassworld] = useState('');
    const [showPassword, setShowPassword] = useState(false);

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const currentUser = useSelector((state) => state.auth.currentUser);

    const handleEmail = (e) => {
        setEmail(e.target.value);
    }
    const handlePassword = (e) => {
        setPassworld(e.target.value)
    }
    const hanldeLogin = () => {
        if(!email || !password){
            alert("Please Enter Email and Password");
            return;
        }
        dispatch(loginUser({ email, password }))
    }
    const togglePassword = () => {
        setShowPassword(!showPassword);
    }
    useEffect(() => {
        if (currentUser) {
            navigate('/dashboard');
        }
    }, [currentUser, navigate]);
    return (
        <>
            <div className='py-5'>
                <div>
                    <h2 className='text-center'>Login</h2>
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
                                type={showPassword ?'text':'password'}
                                value={password}
                                onChange={handlePassword}
                                placeholder='Enter Passworld'
                                className='py-1 border-2 border-gray-500 w-full p-1 rounded '
                            />
                        </div>
                        <div>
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
                </div>
                <div className='py-2'>
                    <button
                        className='py-2 w-full bg-blue-500 rounded text-white'
                        type='button'
                        onClick={hanldeLogin}
                    >
                        Register
                    </button>
                    <div>
                        <p className='text-center'>Don't have account <Link className='underline' to='/register'>Register</Link></p>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Login