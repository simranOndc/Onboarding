import styled from "styled-components";

export const UserGroupListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 150 + "px"};
  width: 210px;
`;

export const UserGroupList = styled.div`
  .crud_tbale.user-group-list div[class*="_TableHeadRow"] > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.user-group-list
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.user-group-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    text-align: center;
    margin: 0 !important;
    min-width: 100px;
    z-index: 1;
    max-width: 100px;
  }
  .crud_tbale.user-group-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.user-group-list div[id*="cell-1"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 100px;
    max-width: 100px;
  }

  .crud_tbale.user-group-list div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .user-group-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }

  .crud_tbale.user-group-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.user-group-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.user-group-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.user-group-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.user-group-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.user-group-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.user-group-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.user-group-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    max-width: 150px;
    width: 150px;
  }
  .crud_tbale.user-group-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.user-group-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 150px;
    max-width: 150px;
    width: 150px;
  }
  .crud_tbale.user-group-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.user-group-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 70px;
    max-width: 70px;
  }
  .crud_tbale.user-group-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
`;
