import Cardmovies from '../Components/Cardmovies'

const Listmovies=({mov,fiTitle,fiRating})=>{




    return(
        <div className='Mav'>
            {
                mov.filter((el,i,t)=>el.title.toUpperCase().includes(fiTitle.toUpperCase()) && el.rating>= fiRating).length==0?
                <h1>Not Found</h1>
                 :
                mov.filter((el,i,t)=>el.title.toUpperCase().includes(fiTitle.toUpperCase()) && el.rating>= fiRating)
                .map((el,i,t)=><Cardmovies key={i}  el={el}/>)
            }
        </div>
    )
}


export default Listmovies