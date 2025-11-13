import styled from "styled-components";

export const Table = styled.div`
  position: relative;
  margin: 24px;
  z-index: 3;

  th,
  td {
    text-align: center;
    width: 200px;
    padding: 10px;
  }
  table,
  th,
  td {
    border: 1px solid black;
    border-collapse: collapse;
  }
`;
