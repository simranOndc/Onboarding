import styled from "styled-components";

export const NpMessageTablePopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + _.kebabHeight
      ? _.coorY + "px"
      : _.coorY - (_.kebabHeight - 150) + "px"};
  width: 200px;
`;

export const NpMailList = styled.div`
  .crud_tbale.np-mailList
    div[class*="rdt_TableBody"]
    div[class*="rdt_TableRow"] {
    cursor: pointer;
  }
  // .crud_tbale.np-mailList
  //   div[class*="rdt_TableHeadRow"]
  //   > div[data-column-id="1"] {
  //   background-color: #f9f9f9;
  //   min-width: 90px; 
  //   max-width: 100px;
  // }
  .crud_tbale.np-mailList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    background-color: #f9f9f9;
    min-width: 90px;
    max-width: 200px;
  }

  .crud_tbale div[class*="_TableRow"] div:first-child {
      min-width: 90px;
    max-width: 200px;
  }
  .crud_tbale.np-mailList div[id*="cell-1"] > div,
  .crud_tbale.np-mailList div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .np-mailList.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.np-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.np-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 120px;
    max-width: 250px;
  }
  .crud_tbale.np-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.np-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 250px;
  }
  .crud_tbale.np-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.np-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 80px;
    max-width: 120px;
  }
  .crud_tbale.np-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.np-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 120px;
    max-width: 140px;
  }

  .crud_tbale.np-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.np-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 80px;
    max-width: 120px;
  }
  .crud_tbale.np-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.np-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;
