import { useState } from "react";
import "./App.css"

import StartGame from "./components/StartGame";
import GamePlay from "./components/GamePlay";



function App() {

  const [isGamePlay, setIsGamePlay] = useState(true);


  function toggleGamePlay(){

    setIsGamePlay((prev) => !prev);

  };

  return (
    <>
    {isGamePlay ? <GamePlay/> : <StartGame toggle={toggleGamePlay} />}
    </>
  );
}

export default App;
