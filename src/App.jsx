import { useState } from "react";
import people from "./data";
import "./App.css";

import Person from "./components/Person";

const App = () => {
  const [peopleData, setPeopleData] = useState(people);
  return (
    <main>
      <div className='container'>
        <h1 className='main-title'>
          {peopleData.length} Birthday{people.length === 1 ? "" : "s"} today
        </h1>
        <div className='people-container'>
          {peopleData.map((person) => (
            <Person key={person.id} person={person} />
          ))}
        </div>
        <button
          className='btn btn-block'
          type='button'
          onClick={() => setPeopleData([])}
        >
          Clear all
        </button>
      </div>
    </main>
  );
};
export default App;
