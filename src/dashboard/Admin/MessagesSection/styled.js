import styled from "styled-components";

export const MessageTableListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + _.kebabHeight
      ? _.coorY + "px"
      : _.coorY - (_.kebabHeight - 150) + "px"};
  width: 200px;
`;

export const AdminMailList = styled.div`
  .crud_tbale.admin-mailList
    div[class*="rdt_TableBody"]
    div[class*="rdt_TableRow"]
    div[class*="rdt_TableCell"]:not(:last-child, :nth-child(5), :nth-child(7)) {
    cursor: pointer;
  }
  .crud_tbale.admin-mailList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    background-color: #f9f9f9;
    min-width: 90px;
    max-width: 100px;
  }

  .crud_tbale.admin-mailList div[id*="cell-1"] {
    background-color: #fff;
    min-width: 90px;
    max-width: 100px;
  }

  .crud_tbale.admin-mailList div[id*="cell-1"] > div,
  .crud_tbale.admin-mailList div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .admin-mailList.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.admin-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.admin-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 120px;
    max-width: 140px;
  }
  .crud_tbale.admin-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.admin-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 120px;
    max-width: 140px;
  }
  .crud_tbale.admin-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.admin-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 250px;
  }
  .crud_tbale.admin-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.admin-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 100px;
    max-width: 120px;
  }
  .crud_tbale.admin-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.admin-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 120px;
    max-width: 140px;
  }
  .crud_tbale.admin-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.admin-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 100px;
    max-width: 120px;
  }

  .crud_tbale.admin-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.admin-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 60px;
    max-width: 60px;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.admin-mailList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.admin-mailList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;
