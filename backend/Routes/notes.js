import express from 'express';
import Note from '../models/Note.js';
import {protect} from '../middleware/auth.js';

const notesRoutes = express.Router();

// get all notes for a user
notesRoutes.get('/', protect , async (req, res) => {
    try {
        const notes = await Note.find({ createdBy: req.user._id }); // here we are finding all the notes that are created by the logged in user and we are sending the notes in the response
        // we will find specifically the notes that are created by the logged in user by using the createdBy field in the note model which is a reference to the user model and we will compare it with the id of the logged in user that we get from the token that we send in the request header and we will only return the notes that are created by the logged in user
        res.status(200).json(notes);
    } catch (error){
        console.error('Error fetching notes:', error);
        res.status(500).json({ message: "Error fetching notes" });
    }
})

// get a single note by id
notesRoutes.get('/:id' , protect , async (req, res) => {
    try {
        const note = await Note.findOne({ _id: req.params.id , createdBy : req.user._id}); // here we are finding a note by id and we are also checking if the note is created by the logged in user or not if the note is not created by the logged in user then we are sending a 404 error
        if(!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        res.status(200).json(note);
    }
    catch (error) {
        console.error('Error fetching note:', error);
        res.status(500).json({ message: "Error fetching note" });
    }
})

// create a new note
notesRoutes.post('/', protect , async (req, res) => {
    const {title , description} = req.body;
    try {
        if(!title || !description) {
            return res.status(400).json({ message: 'Please provide all required fields' });
        }
        const note = await Note.create({title , description , createdBy : req.user._id}); // here we are creating a new note with the title and description that we get from the request body and we are also setting the createdBy field to the id of the logged in user so that we can later find all the notes that are created by the logged in user
        res.status(201).json(note);
    } catch (error) {
        console.error('Error creating note:', error);
        res.status(500).json({ message: "Error creating note" });
    }
})

// update a note 
notesRoutes.put('/:id',protect, async (req, res) => {
    const {title , description} = req.body;
    try {
        const note = await Note.findById(req.params.id); // here we are finding a note by id and we are also checking if the note is created by the logged in user or not if the note is not created by the logged in user then we are sending a 404 error
        if(!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        note.title = title || note.title; // if the title is not provided then we are keeping the old title
        note.description = description || note.description; // if the description is not provided then we are keeping the old description
        const updatedNote = await note.save(); // here we are saving the updated note to the database
        res.status(200).json(updatedNote);
    } catch(error) {
        console.error('Error updating note:', error);
        res.status(500).json({ message: "Error updating note" });
    }
})

// delete a note
notesRoutes.delete('/:id', protect , async (req, res) => {
    const {id} = req.params;
    try {
        const note = await Note.findById(req.params.id); // here we are finding a note by id and we are also checking if the note is created by the logged in user or not if the note is not created by the logged in user then we are sending a 404 error
        if(!note) {
            return res.status(404).json({ message: 'Note not found' });
        }
        await note.deleteOne(); // here we are deleting the note from the database
        res.status(200).json({ message: 'Note deleted successfully' });
    } catch(error) {
        console.error('Error deleting note:', error);
        res.status(500).json({ message: "Error deleting note" });
    }
})

export default notesRoutes;

