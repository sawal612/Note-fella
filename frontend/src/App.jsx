import React from 'react'
import Navbar from './components/Navbar'
import { useState, useEffect} from 'react';
import { BrowserRouter , Routes, Route , Navigate} from 'react-router-dom';
import Login from './components/Login'
import Register from './components/Register';
import Home from './components/Home';
import axios from 'axios';
import api from './api.js';

const App = () => {
  const [user, setUser] = useState(null); // we are storing the user information in the state so that we can use it in the Navbar component to display the username and also to check if the user is logged in or not. We are initializing it with undefined because when the app is first loaded, we don't know if the user is logged in or not. So we will check for the token in local storage and if it is present then we will set the user state to the user information we received from the server.
  const [loading, setLoading] = useState(true); // we are using this state to show a loading spinner while we are fetching the user information from the server. We are initializing it with true because when the app is first loaded, we are fetching the user information from the server and we want to show a loading spinner until we get the response from the server.
  // now if we refresh page , it again takes us to login page because the state is lost. So we need to store the user information in local storage and retrieve it when the page is refreshed. We can do this by using useEffect hook and checking if the user information is present in local storage or not. If it is present then we can set the user state to that information.
  useEffect(() => {
    const fetchUser = async () => {
      const token = localStorage.getItem('token');
      if(!token) {
        setLoading(false); // if there is no token in local storage then we can set the loading state to false because we don't need to fetch the user information from the server and we can show the login page to the user.
        return; // we can return from the function because we don't need to fetch the user information from the server if there is no token in local storage.
      }
        try {
          const { data } = await api.get('/api/users/me', {
            headers: {
              Authorization: `Bearer ${token}`
            }
          });
          setUser(data); // setting the user state to the user information we received from the server we didn't use user.username because we are storing the whole user object in the state and not just the username. So we can access the username by using user.username
        } catch (error) {
          localStorage.removeItem('token'); // if there is an error while fetching the user information then we can remove the token from local storage because it means that the token is invalid or expired and we don't want to keep it in local storage 
          console.error('Error fetching user:', error);
        } finally {
          setLoading(false); // we can set the loading state to false because we have finished fetching the user information from the server and we can show the login page to the user.
        }
      }
    fetchUser(); // calling the fetchUser function to get the user information when the component is mounted
} , []); // the empty dependency array means that this useEffect will run only once when the component is mounted and not on every render

  if(loading) {
    return <p>Loading...</p> // we can show a loading spinner to the user while we are fetching the user information from the server. We can use a library like react-spinners to show a loading spinner.
  }
  return (
      <div className= 'min-h-screen bg-gray-800 text-white'>
        <Navbar user={user} setUser={setUser} /> 
        {/* // we are passing the user state and setUser function as props to the Navbar component so that we can use it in the Navbar component to display the username and also to check if the user is logged in or not. */}
        {/**here in setUser={setUser} Left side setUser is the prop name and right side setUser is the function */}
        {user === undefined && (<p>loading...</p>)}
        <Routes>
          <Route path='/login' element= {user ? <Navigate to='/' /> : <Login setUser={setUser} />} />
          <Route path='/register' element= {user ? <Navigate to='/' /> : <Register setUser={setUser} />} />
          <Route path='/' element= {user ? <Home /> : <Navigate to='/login' />} />
        </Routes>
      </div>
  )
}


export default App 