
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Rating from '@mui/material/Rating';

const AddMovie=({movies, setMovies})=>{

    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);


    const [title, setTitle] = useState('')
    const [description, setDescription] = useState('')
    const [posterURL, setPosterURL] = useState('')
    const [rating, setRating] = useState(0)
    const[trailer, setTrailer]= useState('')

    const handleAdd=()=>{

        if (title !== '' && description !== '' && posterURL !== '' && rating !== 0 && trailer !== '') {
            setMovies([...movies, {title, description, posterURL, rating, trailer, id : Math.random()}])
            handleClose()
            setTitle('')
            setDescription('')
            setPosterURL('')
            setRating(0)
            setTrailer('')


        } else {
            handleClose()
            alert('Thabet Ro7ek')
        }
        
        }
    return(
    <>
    <div id="addm">
      <Button  variant="outline-success" onClick={handleShow} >
        Add Movie +
      </Button>
    </div>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add new movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
            <Form>

      <Form.Group className="mb-3">
        <Form.Label>Title</Form.Label>
        <Form.Control onChange={(e)=> setTitle(e.target.value)} type="text" placeholder="Enter title" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Description</Form.Label>
        <Form.Control onChange={(e)=> setDescription(e.target.value)} type="text" placeholder="Enter description" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Image</Form.Label>
        <Form.Control onChange={(e)=> setPosterURL(e.target.value)} type="text" placeholder="Enter image" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Trailer</Form.Label>
        <Form.Control onChange={(e)=> setTrailer(e.target.value)} type="text" placeholder="Enter trailer" />
      </Form.Group>

      <Form.Group className="mb-3">
        <Form.Label>Rating</Form.Label>
        <br/>
        <Rating onChange={(e, value)=> setRating(value)}/>
      </Form.Group>

    
    
    </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAdd}>
            ADD
          </Button>
        </Modal.Footer>
      </Modal>
    </>
    )
}

export default AddMovie