import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Form from 'react-bootstrap/Form';
import Rating from '@mui/material/Rating';


const Addmovies=({mov, setMov})=>{
  
  const[title, setTitle]=useState('');
  const[bio, setBio]=useState('');
  const[img, setImg]=useState('');
  const[rating, setRating]=useState(0);

  const [show, setShow] = useState(false);

  const handleClose = () => setShow(false);
  const handleShow = () => setShow(true);

const handleAdd=()=>{
  if (title!=''&& bio!=''&& img!=''&& rating!=0) {
    setMov([...mov, {title,bio,rating,img, id:Math.random()}])
    handleClose()

    
  } else {
    handleClose()
    alert('thabet rouhek')
  }

}
    return(
        <div>
    <Button variant="outline-success" onClick={handleShow}>
        +
      </Button>

      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          <Modal.Title>Add Movie</Modal.Title>
        </Modal.Header>
        <Modal.Body>
    <Form>
      <Form.Group className="mb-3">
        <Form.Label>Title</Form.Label>
        <Form.Control type="text" placeholder='Enter title' onChange={(e)=>setTitle(e.target.value)} />
      </Form.Group>
      <Form.Group className="mb-3">
        <Form.Label>Bio</Form.Label>
        <Form.Control type="text" rows={3} placeholder='Enter bio' onChange={(e)=>setBio(e.target.value)}/>
      </Form.Group>
            <Form.Group className="mb-3">
        <Form.Label>Image</Form.Label>
        <Form.Control type="text" rows={3} placeholder='Enter URL' onChange={(e)=>setImg(e.target.value)}/>
      </Form.Group>
            <Form.Group className="mb-3">
        <Form.Label>Rating</Form.Label>
        <br/>
        <Rating onChange={(e)=>setRating(e.target.value)}/> 
      </Form.Group>
    </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleClose}>
            Close
          </Button>
          <Button variant="primary" onClick={handleAdd}>Add </Button>
        </Modal.Footer>
      </Modal>
        </div>
    )
}


export default Addmovies