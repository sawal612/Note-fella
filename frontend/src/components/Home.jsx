import React from 'react'
import { useState, useEffect } from 'react'
import axios from 'axios'
import NoteModal from './NoteModal'
import {useLocation} from 'react-router-dom';
import api from '../api.js'
// import { set } from 'mongoose'

const Home = () => {
  const [notes , setNotes] = useState([]); // we are using this state to store the notes we get from the server. We are initializing it with an empty array because when the component is first loaded, we don't have any notes to display. So we will fetch the notes from the server and set the notes state to that information.
  const [error , setError] = useState(null); // we are using this state to store the error we get from the server. We are initializing it with null because when the component is first loaded, we don't have any error to display. So we will fetch the notes from the server and if there is an error then we will set the error state to that information.
  const [isModalOpen , setIsModalOpen] = useState(false); // we are using this state to store the modal open state. We are initializing it with false because when the component is first loaded, we don't want to show the modal. So we will set the isModalOpen state to true when the user clicks on the create note button and we will set it to false when the user closes the modal.
  const [editNote , setEditNote] = useState(null); // we are using this state to store the note we want to edit. We are initializing it with null because when the component is first loaded, we don't have any note to edit. So we will set the editNote state to the note we want to edit when the user clicks on the edit button and we will set it to null when the user closes the modal or saves the note.
  const location = useLocation();
  const handleEdit = (note) => {
    setEditNote(note); // we are setting the editNote state to the note we want to edit. We are using the setEditNote function to update the editNote state because we are using useState hook to create the editNote state and setEditNote function is used to update the state.
    setIsModalOpen(true); // we are setting the isModalOpen state to true to show the modal when the user clicks on the edit button.
  }
  
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token'); // we are getting the token from local storage because we need to send it in the headers of the request to the server to delete the note. We are using local storage because when the user logs in, we store the token in local storage and we can retrieve it from there when we need it.
      if(!token) {
        setError('No authentication token found. Please log in.'); // if there is no token in local storage then we can set the error state to this message because it means that the user is not logged in and we don't want to delete the note from the server if the user is not logged in.
        return; // we can return from the function because we don't need to delete the note from the server if there is no token in local storage.
      }
      await api.delete(`/api/notes/${id}` , {
        headers: {
          Authorization: `Bearer ${token}` // we are sending the token in the headers of the request to the server to delete the note. We are using Bearer authentication because it is a standard way of sending the token in the headers of the request. We are using template literals to concatenate the token with the string 'Bearer '.
        }
      })
      setNotes(notes.filter(note => note._id !== id)); // we are updating the notes state by filtering out the note that we just deleted from the server. We are using the filter method to create a new array of notes that does not include the note that we just deleted. We are using the _id property of the note to compare it with the id of the note that we just deleted. If the _id of the note is not equal to the id of the note that we just deleted then we are keeping that note in the new array of notes and if it is equal then we are filtering it out from the new array of notes. Finally, we are setting the notes state to that new array of notes.
    }catch (error) {
      setError(error.message);
    }
  }

  const fetchNotes = async () => {
    try {
      const token = localStorage.getItem('token'); // we are getting the token from local storage because we need to send it in the headers of the request to the server to get the notes. We are using local storage because when the user logs in, we store the token in local storage and we can retrieve it from there when we need it.
      if(!token) {
        setError('No authentication token found. Please log in.'); // if there is no token in local storage then we can set the error state to this message because it means that the user is not logged in and we don't want to fetch the notes from the server if the user is not logged in.
        return; // we can return from the function because we don't need to fetch the notes from the server if there is no token in local storage.
      }
      const searchParams = new URLSearchParams(location.search); // we are using the URLSearchParams API to get the search query from the URL. We are using location.search to get the search query from the URL because it contains the query string of the URL. We are using the URLSearchParams API to parse the query string and get the value of the search parameter.
      const search = searchParams.get('search') || ""; // we are using the get method of the URLSearchParams API to get the value of the search parameter from the query string. We are using the search variable to store the value of the search parameter because we will use it in the request to the server to get the notes that match the search query.

      const { data } = await api.get('/api/notes' , {
        headers: {
          Authorization: `Bearer ${token}` // we are sending the token in the headers of the request to the server to get the notes. We are using Bearer authentication because it is a standard way of sending the token in the headers of the request. We are using template literals to concatenate the token with the string 'Bearer '.
        }
      });
      const filteredNotes = search ? data.filter((note) => note.title.toLowerCase().includes(search.toLowerCase()) || note.description.toLowerCase().includes(search.toLowerCase())) : data; // we are filtering the notes we received from the server based on the search query. We are using the filter method to create a new array of notes that includes only the notes that match the search query. We are using the toLowerCase method to convert the title and description of the note to lowercase so that we can perform a case-insensitive search. We are using the includes method to check if the title or description of the note includes the search query. If it does then we are keeping that note in the new array of notes and if it doesn't then we are filtering it out from the new array of notes.
      setNotes(filteredNotes); // setting the notes state to the filtered notes we received from the server. We are using the filteredNotes variable to store the filtered notes because we will use it to set the notes state. We are using setNotes function to update the notes state because we are using useState hook to create the notes state and setNotes function is used to update the state.
      console.log(data); // we are logging the data we received from the server to the console to check if we are getting the correct data from the server. We can remove this line later when we are sure that we are getting the correct data from the server.
    } catch (error) {
      setError(error.message);
    }
  }

  useEffect(() => {
    fetchNotes(); // calling the fetchNotes function to get the notes when the component is mounted. We are using useEffect hook to call the fetchNotes function when the component is mounted because we want to fetch the notes from the server when the component is first loaded. We are passing an empty array as the second argument to useEffect hook because we want to call the fetchNotes function only once when the component is mounted and not on every render.
  } ,[location.search]) // if we don't pass the empty array as the second argument to useEffect hook then the fetchNotes function will be called on every render and we don't want that because it will cause an infinite loop and we don't want that. So we are passing an empty array as the second argument to useEffect hook to call the fetchNotes function only once when the component is mounted.
  
const handleSaveNote = async (newNote) => {
  if(editNote) {
    // if editNote is not null then we are updating the note
    setNotes(notes.map(note => note._id === editNote._id ? newNote : note)); // we are updating the notes state by mapping through the notes array and checking if the _id of the note is equal to the _id of the editNote. If it is equal then we are replacing that note with the newNote and if it is not equal then we are keeping that note as it is. Finally, we are setting the notes state to that new array of notes.
} else {
    // if editNote is null then we are creating a new note
    setNotes([...notes , newNote]); // we are updating the notes state by creating a new array of notes that includes all the notes in the current notes state and the newNote. We are using the spread operator to create a new array of notes that includes all the notes in the current notes state and the newNote. Finally, we are setting the notes state to that new array of notes.
}
setIsModalOpen(false); // we are setting the isModalOpen state to false to close the modal when the user saves the note. We are using the setIsModalOpen function to update the isModalOpen state because we are using useState hook to create the isModalOpen state and setIsModalOpen function is used to update the state.
setEditNote(null); // we are setting the editNote state to null to clear the editNote state when the user saves the note. We are using the setEditNote function to update the editNote state because we are using useState hook to create the editNote state and setEditNote function is used to update the state.
}
  
  return (
    <div className='container mx-auto px-4 py-8 min-h-screen bg-gray-800 text-white'>
      {error && <p className='text-red-500 mb-4'>{error}</p>}
      <NoteModal isOpen={isModalOpen} onClose= {() => {setIsModalOpen(false); setEditNote(null);}} note={editNote} onSave = {handleSaveNote} />
      <button className='fixed bottom-10 right-10 w-14 h-14 bg-black rounded-full shadow-lg flex items-center justify-center text-white text-3xl hover:bg-gray-700 transition-colors duration-300' onClick={() => setIsModalOpen(true)}>
        <span className='text-white text-2xl text-center'>+</span>
      </button>
      <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
        {notes.map((note) => (
          <div key={note._id} className= 'bg-gray-700 p-4 rounded-md mb-4'>
            <h3 className='font-semibold text-lg'>{note.title}</h3>
            <p>{note.description}</p>
            <p className='text-gray-400 text-sm'>{new Date(note.createdAt).toLocaleDateString()}</p> 
            <div className='flex space-x-2 mt-2'>
              <button className='bg-yellow-500 border border-none rounded-md text-white py-0.5 px-2 hover:bg-yellow-600 ' onClick={() => handleEdit(note)}>Edit</button>
              <button className='bg-red-500 border border-none rounded-md text-white py-0.5 px-2 hover:bg-red-600 ' onClick={() => handleDelete(note._id)}>Delete</button>
              {/* here we didn't write notes._id but we wrote note._id because note is the individual note object in the map function */}
            </div>
          </div>
        ))}
      </div>
    </div>

  )
}

export default Home