

import AddMovie from "./AddMovie"
import CardMovie from "./CardMovie"
import FilterMovies from "./FilterMovies"

const ListMovies=({movies, fiTitle, njoum, setFiTitle,setNjoum,setMovies})=>{

    var x = movies.filter((el,i,t)=> el.title.toUpperCase().includes(fiTitle.toUpperCase()) && el.rating >= njoum)
    return(
        <div>
            <FilterMovies setFiTitle={setFiTitle} setNjoum={setNjoum} fiTitle={fiTitle} njoum={njoum}/>
            <AddMovie movies={movies} setMovies={setMovies}/>

        
        <div className="divFlex">
            {

                x.length === 0 ?

                <h1>Not Found</h1>

                :

                x.map((el,i,t)=> <CardMovie el={el}/>)
            }
        </div>
        </div>
    )
}

export default ListMovies