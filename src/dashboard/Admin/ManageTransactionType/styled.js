import styled from "styled-components";

export const TransactionTableList = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 100 + "px"};
  width: 220px;
`;

export const ManageTransactionTable = styled.div`
  .crud_tbale.manageTransactionList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 70px;
    max-width: 100px;
  }

  .crud_tbale.manageTransactionList div[id*="cell-1"] {
    min-width: 70px;
    max-width: 100px;
  }

  .crud_tbale.manageTransactionList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .manageTransactionList.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.manageTransactionList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.manageTransactionList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    margin: 0;
    min-width: 55px;
    max-width: 55px;
    z-index: 1;
    justify-content: center;
  }
  .crud_tbale.manageTransactionList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
`;
