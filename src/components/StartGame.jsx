import styled from "styled-components";

function StartGame({toggle}) {
    return(
        <Container>
            <img src="/images/dices.png" alt="" />
            <div className="content">
                <h1>DICE GAME</h1>
<Button onClick={toggle}>Play Now</Button>
            </div>
            
        </Container>
    )
}

export default StartGame;

const Container = styled.div`
max-width: 1180px;
display: flex;
height: 100vh;
margin: 0 auto;
align-items: center;

.content{
    h1{
        font-size: 96px;
    }
}

`

const Button = styled.button`
    color: white;
    padding: 10px 18px;
    background-color: black;
    min-width: 220px;
    border-radius: 5px;
    border: none;
    font-size: 16px;
    border: 1px solid transparent;
    transition: 0.4s ease-in ;
    cursor: pointer;
    &:hover{
        background-color: white;
        border: 1px solid;
        color: black;
        transition: 0.3s ease-in ;
    }
`