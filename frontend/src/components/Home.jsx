import React from 'react'
import { useNavigate } from 'react-router-dom'

const Home = ({notes, setnotes, handleSubmit, handleDelete, fetchNotes}) => {
  const navigate = useNavigate();
  return (
    <>
    <form onSubmit = {handleSubmit} className = 'note-create-form'>
        <input type="text" name = "title" placeholder='Enter Title'/>
        <input type="text" name="description" placeholder="Enter Description" />
        <button>Create Note</button>
    </form>
    <div className="notes">
        {notes.map((note) => {
            return <div key = {note._id} className="note">
                <h1>{note.title}</h1>
                <p>{note.description}</p>
                <button onClick={() => {handleDelete(note._id)}}>Delete</button>
                <button onClick={() => {
                    navigate(`/update/${note._id}`);
                }}>Update</button>
            </div>
        })}
    </div>
    </>
  )
}

export default Home
