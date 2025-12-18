import { useState } from 'react';
import Rating from '@mui/material/Rating';
import Card from 'react-bootstrap/Card';
const Cardmovies=({el})=>{

const [showmore, setShowmore]= useState(false)



    return(
    <Card style={{ width: '18rem' }}>
      <Card.Img variant="top" src={el.img} style={{height:"423.8px", width:"286px"}}/>
      <Card.Body>
        <Card.Title>{el.title}</Card.Title>
        <Card.Text>
        {
           showmore ? el.bio :`${el.bio.substring(0,150)}...`
        }
          <button className={showmore? "ahmer" :"akther" }  onClick={()=>setShowmore(!showmore)}>{showmore ? "Show Less": "Show More"}</button>
                <br/>
        <br/>
        <Rating value={el.rating} readOnly /> 
        </Card.Text>
      

      </Card.Body>
    </Card>
    )
}


export default Cardmovies