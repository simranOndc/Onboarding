import styled from "styled-components";

export const BookDemoSlotBox = styled.div`
  .crud_tbale.BookDemoSlot div[class*="_TableHeadRow"] > div:nth-child(1) {display: none;}
  .crud_tbale.BookDemoSlot div[class*="_TableBody"] > div[class*="_TableRow"] > div:nth-child(1) {display: none;}
  .crud_tbale.BookDemoSlot.overflow-hidden > div:first-child {overflow-x: hidden;}
  .crud_tbale.BookDemoSlot
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.BookDemoSlot
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
      min-width: 30px;
      max-width: 30px;
  }
  .crud_tbale.BookDemoSlot
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.BookDemoSlot
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.BookDemoSlot
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.BookDemoSlot
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
      min-width: 150px;
  }
  .crud_tbale.BookDemoSlot
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.BookDemoSlot
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    max-width: 180px;
    min-width: 150px;
  } 
  .crud_tbale.BookDemoSlot
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.BookDemoSlot
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    max-width: 150px;
    min-width: 100px;
  } 
  .crud_tbale.BookDemoSlot
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.BookDemoSlot
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    max-width: 150px;
    min-width: 150px;
  }
`;

export const BookDemoExpendableBox = styled.div`
  .crud_tbale.BookDemoSlotInner div[class*="_TableHeadRow"] > div:nth-child(1) {display: flex;}
  .crud_tbale.BookDemoSlotInner div[class*="_TableBody"] > div[class*="_TableRow"] > div:nth-child(1) {display: flex;}

  .crud_tbale.BookDemoSlotInner div[class*="rdt_TableHeadRow"] > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    /* color: #fff; */
    text-align: center;
    margin: 0 !important;
    min-width: 50px; 
    max-width: 50px;
    width: 50px;
    z-index: 1
  }
  .crud_tbale.BookDemoSlotInner div[class*="rdt_TableHeadRow"] > div[data-column-id="1"] > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.BookDemoSlotInner div[id*="cell-1"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 50px; 
    max-width: 50px;
    width: 50px;
  }
  .crud_tbale.BookDemoSlotInner div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }

  .crud_tbale.BookDemoSlotInner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
      min-width: 70px;
      width: 70px;
      max-width: 70px;
  }
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
      min-width: 120px;
      width: 120px;
      max-width: 120px;
  }
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) { 
      min-width: 250px;
  }
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    max-width: 100px;
    width: 100px;
    min-width: 100px;
  } 
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    max-width: 150px;
    width: 150px;
    min-width: 150px;
  } 
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    max-width: 150px;
    width: 150px;
    min-width: 150px;
  } 
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    max-width: 70px;
    width: 70px;
    min-width: 70px;
  } 
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(9),
  .crud_tbale.BookDemoSlotInner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(9) {
    max-width: 150px;
    width: 150px;
    min-width: 150px;
  } 

`;
