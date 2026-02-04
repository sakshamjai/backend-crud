import axios from 'axios';
import React from 'react'
import { useNavigate, useParams } from 'react-router-dom';


const Update = ({fetchNotes}) => {
  const navigate = useNavigate();
  const {id} = useParams();
  function handleUpdate(e){
    e.preventDefault();
    axios.patch(`http://localhost:3000/api/notes/${id}`,{
      description: e.target.elements.newDescription.value
    })
    .then((res) => {
      console.log(res.data.message);
      fetchNotes();
      navigate('/');
    })
  }
  return (
    <>
      <form onSubmit = {handleUpdate}className='note-update-form'>
        <input type="text" name = 'newDescription' placeholder='Enter new Description' />
        <button>Update</button>
      </form>
    </>
  )
}

export default Update
