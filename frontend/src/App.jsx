import { useEffect, useState } from 'react'
import './index.css'
import axios from 'axios'
import { Route, Routes, useParams } from 'react-router-dom'
import Home from './components/Home'
import Update from './components/Update'
function App() {
  const [notes, setnotes] = useState([])
  function fetchNotes(){
    axios.get('http://localhost:3000/api/notes')
    .then((res) => {
      console.log(res.data.notes);
      setnotes(res.data.notes);
    })
  }
  useEffect(() => {
    fetchNotes();
  }, [])

  function handleSubmit(e){
    e.preventDefault();
    console.log(e.target.elements); 
    const {title, description} = e.target.elements;
    axios.post('http://localhost:3000/api/notes',{
      title: title.value,
      description: description.value
    })
    .then(res => {
      console.log(res.data);
      fetchNotes();
    })
  }

  function handleDelete(noteId){
    axios.delete('http://localhost:3000/api/notes/'+noteId)
    .then(res => {
      console.log(res.data.message);
      fetchNotes();
    })
  }
  return <>
  <Routes>
    <Route path='/' element = {<Home notes = {notes} setnotes = {setnotes} handleSubmit = {handleSubmit} handleDelete = {handleDelete} fetchNotes = {fetchNotes}/>}></Route>
    <Route path='/update/:id' element = {<Update fetchNotes = {fetchNotes} />}></Route>
  </Routes>
  </>
}

export default App
