
import { useState } from 'react';
import './App.css';
import NavMovie from './Components/NavMovie';
import ListMovies from './Components/ListMovies';
import { Route,Routes } from 'react-router-dom';
import Home from './Components/Home';
import MovieDescription from './Components/MovieDescription';


function App() {

  const [movies, setMovies] = useState([
        {title : 'Interstellar', description :"Interstellar is a 2014 Christopher Nolan sci-fi epic about a future Earth facing ecological collapse, where former NASA pilot Cooper (Matthew McConaughey) joins a mission through a wormhole near Saturn to find a new habitable planet for humanity, exploring themes of love, survival, and humanity's place in the cosmos while grappling with relativity, black holes, and time dilation. The film follows Cooper's poignant journey as he leaves his children, especially his daughter Murph, to save mankind, with their separation highlighting the devastating effects of time experienced differently in space. ", posterURL:"https://consequence.net/wp-content/uploads/2014/11/interstellar.png?resize=768" , id : Math.random(), rating: 5, trailer :"https://youtube.com/embed/zSWdZVtXT7E?si=-UTqtLosDgZWBkXf"},
        {title: "Inception" , description: "Inception (2010) is a complex sci-fi heist film about Dom Cobb (Leonardo DiCaprio), a thief who steals secrets by entering people's dreams, who is hired for the opposite task: inception, planting an idea in a CEO's mind, in exchange for clearing his name and returning to his children, navigating layered dream worlds while confronting his own guilt over his deceased wife, Mal. Directed by Christopher Nolan, the film blends action with profound themes of reality vs. dreams, memory, and the power of ideas, featuring intricate world-building and an iconic ambiguous ending", posterURL:"https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg" , id : Math.random(), rating: 4, trailer: "https://youtube.com/embed/YoHD9XEInc0?si=2d66MNUWZRnfxxiu"},
        {title: "Oppenheimer" , description: "Oppenheimer is a 2023 Christopher Nolan epic film chronicling the life of American theoretical physicist J. Robert Oppenheimer, focusing on his pivotal role as director of the Manhattan Project and his moral struggles with developing the atomic bomb, exploring themes of ambition, scientific responsibility, and the devastating global consequences of nuclear weapons, framed through his career, the secret lab at Los Alamos, and later security hearings. Starring Cillian Murphy as Oppenheimer, the film dramatizes the creation of the first nuclear weapons and Oppenheimer's subsequent downfall due to accusations of communist sympathies, blending historical events with subjective storytelling. ", posterURL:"https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg" , id : Math.random(), rating: 3, trailer:"https://youtube.com/embed/uYPbbksJxIg?si=gdSJJkhYiyRXDWEC"}
    ])

  const [fiTitle, setFiTitle] = useState('')
  const [njoum, setNjoum] = useState(0)

  return (
    <div>
      <NavMovie/>
      <Routes>
        <Route path='/' element={<Home/>}/>
        <Route path='/Movies' element={<ListMovies movies={movies} fiTitle={fiTitle} njoum={njoum} setMovies={setMovies} setFiTitle={setFiTitle} setNjoum={setNjoum}/>} />
        <Route path='/Description/:id' element={<MovieDescription movies={movies}/>}/>
      </Routes>
    </div>
  );
}

export default App;
