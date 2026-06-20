import React from 'react'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import axios from 'axios'
import api from '../api.js'


const Register = ({ setUser }) => {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const navigate = useNavigate();
  const handleSubmit = async (e) => {
    e.preventDefault(); // because we don't want the page to refresh after submitting the form
    try {
      const { data } = await api.post('/api/users/register' , { email , password , username})  // destucturing the response to get the data object which contains the token
      localStorage.setItem('token' , data.token) // storing the token we received from the server in local storage
      setUser(data) // storing the user information in the parent component
      navigate('/') // redirecting the user to the home page after successful registration
      // The confusion is that POST doesn't only send data, it also receives a response. When we make a POST request to the server, we can send data in the request body (like email and password), but the server can also send back a response that contains data (like a token or user information).
    }
  catch(error) {
      setError(error.response.data.message)
    }
  }

  return (
    <div className='container mx-auto max-w-md mt-10 p-6 bg-white rounded-lg shadow-md w-2/3'>
      <h2 className='text-black text-2xl font-semibold text-center'>Register</h2>
      {error && <p className='text-red-500 mb-2 text-center'>{error}</p>}
      <form className='space-y-4' onSubmit={handleSubmit}>
        <div>
          <input type="text" placeholder='Username' onChange={(e) => setUsername(e.target.value)} className='w-full px-2 py-2 mt-2 border border-black rounded-md text-black' required></input>
          <input type="email" placeholder='Email' onChange={(e) => setEmail(e.target.value)} className='w-full px-2 py-2 mt-2 border border-black rounded-md text-black' required></input>
          <input type="password" placeholder='Password' onChange={(e) => setPassword(e.target.value)} className='w-full px-2 py-2 mt-2 border border-black rounded-md text-black' required></input>
          <button className='w-full bg-gray-900 text-white font-semibold rounded-lg mt-3 py-2 px-3 hover:bg-gray-700' type='submit'>Register</button>
        </div>
      </form>
      <p className='text-center mt-4 text-gray-600'>
        Already have an account? <Link to="/login" className='text-blue-500 cursor-pointer hover:underline'>Login</Link>
      </p>
    </div>
  )
}
export default Register
