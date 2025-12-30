import { useEffect, useState } from "react";
import "./style.css";
function App() {
  const [characters, setCharacters] = useState([]);
  

  useEffect(() => {
    fetch("https://rickandmortyapi.com/api/character")
      .then(res => res.json())

      .then(data => {
        setCharacters(data.results);
        (false);
      })
      .catch(err => console.error(err));
  }, []);



  return (
    <div className="container">
      {characters.map(character => (
        <div key={character.id} className="card">
<div className="card-body">
          <img src={character.image}
           alt={character.name} />
           <div className="card-info">

                    <h3>{character.name}</h3>
          <p>Статус: 
            {character.status}
          </p>
          <p>Вид: {character.species}</p>
           </div>
        
           </div>
      
          

        </div>
      ))}
    </div>
  );
}

export default App;
