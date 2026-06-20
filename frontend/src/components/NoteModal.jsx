import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import api from '../api.js'
const NoteModal = ({ isOpen, onClose, note, onSave }) => {
    const [title , setTitle] = useState(''); // we are using this state to store the title of the note we are creating. We are initializing it with an empty string because when the component is first loaded, we don't have any title to display. So we will get the title from the input field and set the title state to that information.
    const [description , setDescription] = useState(''); // we are using this state to store the description of the note we are creating. We are initializing it with an empty string because when the component is first loaded, we don't have any description to display. So we will get the description from the input field and set the description state to that information.
    const [error , setError] = useState(null);

    const handleSubmit = async (e) => { 
        try{
            e.preventDefault(); // we are preventing the default behavior of the form submission because we don't want the page to reload when the form is submitted. We want to handle the form submission in our own way.
            const token = localStorage.getItem('token'); // we are getting the token from the local storage because we need to send the token in the request header to the server so that the server can verify that the user is authenticated and authorized to create a note.
            if(!title || !description) {
                setError('Please provide all required fields');
                return;
            }
            const payload = { title , description }; // we are creating a payload object that contains the title and description of the note we are creating. We will send this payload in the request body to the server so that the server can create a new note with this information.
            const config = {
                headers : {
                    'Authorization' : `Bearer ${token}`
                }
            }
            if(note) {
                const {data} = await api.put(`api/notes/${note._id}` , payload , config); // we are sending a PUT request to the server to update the note with the new title and description. We are sending the note id in the request URL so that the server can find the note we want to update. We are sending the payload in the request body so that the server can update the note with this information. We are sending the config object in the request header so that the server can verify that the user is authenticated and authorized to update this note.
                onSave(data); // we are calling the onSave function that we got from the parent component and passing the updated note data to it so that the parent component can update the notes state with this new information.
            } else {
                const {data} = await api.post('api/notes', payload, config); // we are sending a POST request to the server to create a new note. We are sending the payload in the request body so that the server can create a new note with this information. We are sending the config object in the request header so that the server can verify that the user is authenticated and authorized to create a new note.
                onSave(data); // we are calling the onSave function that we got from the parent component and passing the newly created note data to it so that the parent component can update the notes state with this new information.
            }
            setTitle(''); // we are setting the title state to an empty string to clear the input field after the note is created or updated. We are using the setTitle function to update the title state because we are using useState hook to create the title state and setTitle function is used to update the state.
            setDescription(''); // we are setting the description state to an empty string to clear the input field after the note is created or updated. We are using the setDescription function to update the description state because we are using useState hook to create the description state and setDescription function is used to update the state.
            onClose(); // we are calling the onClose function that we got from the parent component to close the modal after the note is created or updated. We are using the onClose function to close the modal because we are passing it as a prop from the parent component and we want to use it to close the modal when the note is created or updated.
        } catch(error) {
            setError("error saving note"); // we are setting the error state to the error message that we got from the server if there is an error while creating or updating the note. We are using the setError function to update the error state because we are using useState hook to create the error state and setError function is used to update the state.
        }
    }
    useEffect(() => {
        setTitle(note ? note.title : ''); // if the note is not null then we are setting the title state to the title of the note we are editing. If the note is null then we are setting the title state to an empty string because we are creating a new note.
        setDescription(note ? note.description : ''); // if the note is not null then we are setting the description state to the description of the note we are editing. If the note is null then we are setting the description state to an empty string because we are creating a new note.
    }, [note]); // we are using the useEffect hook to set the title and description state when the note prop changes. We are passing the note prop as a dependency to the useEffect hook so that it runs whenever the note prop changes.
    
if(!isOpen) return null; // if the isOpen prop is false then we are returning null because we don't want to render the modal when it is closed.
  return (
    <div className= 'fixed inset-0 bg-black/30 flex items-center justify-center p-4 z-50'>
       <div className='bg-gray-900 p-6 rounded-lg shadow-lg w-full max-w-md'>
       <h2 className='text-xl font-bold mb-4 text-white '>{note ? 'Edit Note' : 'Create Note'}</h2>
        {error && <p className='text-red-500 mb-4'>{error}</p>}
        <form onSubmit={handleSubmit}>
            <div className='flex flex-col'>
                <input type='text' value={title} onChange={(e) => setTitle(e.target.value)} className='w-full px-3 py-2 border border-gray-600 m-2' placeholder='Note Title'></input>
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} className='w-full px-3 py-2 border border-gray-600 m-2' placeholder='Note Description'></textarea>
                <button type='submit' className='bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-3 rounded-lg w-full m-2 align-self-center'>Save Note</button>
                <button type='button' onClick={onClose} className='bg-gray-500 hover:bg-gray-700 text-white font-bold py-2 px-3 rounded-lg w-full m-2 align-self-center'>Cancel</button>
            </div>
        </form>
       </div>
    </div>
  )
}
export default NoteModal