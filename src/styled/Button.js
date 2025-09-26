import styled from "styled-components";

export const Button = styled.button`
  color: white;
  padding: 10px 18px;
  background-color: black;
  min-width: 220px;
  border-radius: 5px;
  border: none;
  font-size: 16px;
  border: 1px solid transparent;
  transition: 0.4s ease-in;
  cursor: pointer;
  &:hover {
    background-color: white;
    border: 1px solid;
    color: black;
    transition: 0.3s ease-in;
  }
`;