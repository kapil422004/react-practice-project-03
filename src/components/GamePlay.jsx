import styled from "styled-components";
import NumberSelector from "./NumberSelector";
import TotalScore from "./TotalScore";
import RoleDice from "./RoleDice";
import { use, useState } from "react";
import { Button } from "../styled/Button";
import Rules from "./Rules";

function GamePlay() {

  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const [score, setScore] = useState(0);
  const [error, setError] = useState("");
  const [showRules, setShowRules] = useState(false);

    const generateRandomNumber = () => {
    return Math.floor(Math.random() * (7 - 1) + 1);
  };

  function roleDice() {
     if (!selectedNumber){
        setError("You have not selected any number.");
        return;
     } 
    const randomNumber = generateRandomNumber();
    setCurrentDice((prev) => randomNumber);

    if(selectedNumber === randomNumber){
        setScore((prev) => prev + randomNumber)
    } else{
        setScore((prev) => prev - 2);
    }

    setSelectedNumber(undefined)

  };

  function ResetScore(){
    setScore(0);
  }


  return (
    <MainContainer>
      <div className="top_section">
        <TotalScore score={score} />
        <NumberSelector
        error={error}
        setError={setError}
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>
      <RoleDice currentDice={currentDice} roleDice={roleDice} />
      <div className="btn">
        <Button onClick={ResetScore}>Reset Score</Button>
      <Button onClick={() => setShowRules(prev => !prev)} >{showRules ? "Hide" : "Show"} Rules</Button>
      </div>
      {showRules && <Rules/>}
    </MainContainer>
  );
}

export default GamePlay;

const MainContainer = styled.main`
  padding-top: -90px;
  .top_section {
    display: flex;
    justify-content: space-around;
    align-items: end;
    margin-top: -20px;
  }

  .btn{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    margin-top: 10px;
  }
`;
