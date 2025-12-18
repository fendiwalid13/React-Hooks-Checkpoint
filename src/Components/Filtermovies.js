import Button from 'react-bootstrap/Button';
import Rating from '@mui/material/Rating';
import { useState } from "react"

const Filtermovies=({setFiTitle,setFiRating,fiTitle, fiRating})=>{

 const handleReset=()=>{
    setFiTitle('')
    setFiRating(0)
 }

    return(
        <div>
            <input type="text" placeholder="Search here..." onChange={(e)=>setFiTitle(e.target.value)} value={fiTitle}/>
            <Rating value={fiRating} onChange={(e)=>setFiRating(e.target.value)}/>
            <Button onClick={handleReset} variant="warning">Reset</Button>
        </div>
    )
}


export default Filtermovies