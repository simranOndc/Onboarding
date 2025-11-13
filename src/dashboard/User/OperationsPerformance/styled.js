import styled from "styled-components";

export const OperationsBox = styled.div`
  .crud_tbale.opsTableList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    text-align: left;
    margin: 0 10px !important;
    min-width: 80px !important;
    z-index: 1;
  }
  .crud_tbale.opsTableList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-center;
    align-items: center;
  }

  .crud_tbale.opsTableList div[id*="cell-1"] {
    text-align: left;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0 10px;
    min-width: 80px !important;
  }
  .crud_tbale.opsTableList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.opsTableList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"],
  .crud_tbale.opsTableList div[class*="_TableBody"] div[class*="_TableCell"] {
    min-width: 80px;
    text-align: center;
  }
  .crud_tbale.opsTableList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]
    div {
    overflow: initial;
    white-space: initial;
    text-overflow: initial;
  }
`;
