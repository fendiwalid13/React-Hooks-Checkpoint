import { useState } from 'react';
import './App.css';
import Addmovies from './Components/Addmovies';
import Filtermovies from './Components/Filtermovies';
import Listmovies from './Components/Listmovies';
import Navmovies from './Components/Navmovies';

const App=()=> {


  const [mov,setMov]=useState([
        {title : 'Interstellar', bio :"Interstellar is a 2014 Christopher Nolan sci-fi epic about a future Earth facing ecological collapse, where former NASA pilot Cooper (Matthew McConaughey) joins a mission through a wormhole near Saturn to find a new habitable planet for humanity, exploring themes of love, survival, and humanity's place in the cosmos while grappling with relativity, black holes, and time dilation. The film follows Cooper's poignant journey as he leaves his children, especially his daughter Murph, to save mankind, with their separation highlighting the devastating effects of time experienced differently in space. ", img:"https://consequence.net/wp-content/uploads/2014/11/interstellar.png?resize=768" , id : Math.random(), rating: 5},
        {title: "Inception" , bio: "Inception (2010) is a complex sci-fi heist film about Dom Cobb (Leonardo DiCaprio), a thief who steals secrets by entering people's dreams, who is hired for the opposite task: inception, planting an idea in a CEO's mind, in exchange for clearing his name and returning to his children, navigating layered dream worlds while confronting his own guilt over his deceased wife, Mal. Directed by Christopher Nolan, the film blends action with profound themes of reality vs. dreams, memory, and the power of ideas, featuring intricate world-building and an iconic ambiguous ending", img:"https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg" , id : Math.random(), rating: 4},
        {title: "Oppenheimer" , bio: "Oppenheimer is a 2023 Christopher Nolan epic film chronicling the life of American theoretical physicist J. Robert Oppenheimer, focusing on his pivotal role as director of the Manhattan Project and his moral struggles with developing the atomic bomb, exploring themes of ambition, scientific responsibility, and the devastating global consequences of nuclear weapons, framed through his career, the secret lab at Los Alamos, and later security hearings. Starring Cillian Murphy as Oppenheimer, the film dramatizes the creation of the first nuclear weapons and Oppenheimer's subsequent downfall due to accusations of communist sympathies, blending historical events with subjective storytelling. ", img:"https://upload.wikimedia.org/wikipedia/en/4/4a/Oppenheimer_%28film%29.jpg" , id : Math.random(), rating: 3}
    ])

  const [fiTitle, setFiTitle]=useState('')
    const [fiRating, setFiRating]=useState('')

 
  return (
    <div >
        <Navmovies />
        <Filtermovies setFiTitle={setFiTitle} setFiRating={setFiRating} fiTitle={fiTitle} fiRating={fiRating}/>
        <Addmovies mov={mov} setMov={setMov}/>
        <Listmovies mov={mov} fiTitle={fiTitle} fiRating={fiRating}/>
    </div>
  );
}

export default App;
