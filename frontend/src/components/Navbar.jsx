import React from 'react';
import { Link , useNavigate  } from 'react-router-dom';
import { useState , useEffect } from 'react';

const Navbar = ({ user, setUser }) => {
    const navigate = useNavigate();
    const [search, setSearch] = useState('');
    const handleLogout = () => {
        localStorage.removeItem('token'); // remove the token from local storage
        setUser(null); // set the user state to null in the parent component
        navigate('/login'); // redirect the user to the login page
    }
    useEffect(() => {
        if(!user) { // if there is no user not return anything
            return;
        }
        const delay = setTimeout(() => {
            navigate(search.trim() ? `/?search=${encodeURIComponent(search)}` : '/'); // if there is a search query, navigate to the search page with the query, otherwise navigate to the home page

        }, 500); // we are using setTimeout to delay the navigation until the user has stopped typing for 500 milliseconds. This is to prevent unnecessary navigation while the user is still typing their search query. We are also using encodeURIComponent to encode the search query so that it can be safely included in the URL. Finally, we are using navigate to navigate to the appropriate page based on whether there is a search query or not.
        return () => {
            clearTimeout(delay); // we are using clearTimeout to clear the timeout if the user starts typing again before the delay has completed. This is to prevent multiple navigations while the user is still typing their search query.
    } 
    }, [search, navigate, user]); // we are including search, navigate, and user in the dependency array of the useEffect hook because we want the effect to run whenever any of these values change. This is important because we want to navigate to the appropriate page whenever the search query changes or when the user logs in or out.
  return (
    <>
    <nav className="bg-gray-900 p-4 text-white shadow-lg">
        <div className="container mx-auto flex items-center justify-between">
            <Link to="/" className="text-2xl ">Notefella</Link>
            {user && (<>
                <div>
                    <input type='text' placeholder="search..." onChange={(e) => setSearch(e.target.value)} className="w-4/5 px-4 py-2 bg-gray-800 text-white mx-2 border border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500"/>
                </div>
                <div className="flex items-center space-x-4">
                    <span className="text-gray-400 font-medium">{user.username}</span>
                    <button onClick={handleLogout} className="bg-red-500 border border-none rounded-md text-white py-1 px-3 hover:bg-red-600">Logout</button>
                </div>
            </>)}
        </div>
    </nav>
    </>

  )
}

export default Navbar