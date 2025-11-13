import styled from "styled-components";

export const ManageRoleTableList = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + _.kebabHeight
      ? _.coorY + "px"
      : _.coorY - (_.kebabHeight - 150) + "px"};
  width: 220px;
`;

export const ManageRoleTypeTable = styled.div`
  .crud_tbale.manageRoleTypeList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    text-align: center;
    margin: 0 !important;
    min-width: 45px;
    z-index: 1;
    max-width: 45px;
  }
  .crud_tbale.manageRoleTypeList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.manageRoleTypeList div[id*="cell-1"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 45px;
    max-width: 45px;
  }

  .crud_tbale.manageRoleTypeList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .manageRoleTypeList.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }

  .crud_tbale.manageRoleTypeList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.manageRoleTypeList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale.manageRoleTypeList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.manageRoleTypeList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.manageRoleTypeList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.manageRoleTypeList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 150px;
    width: 150px;
  }
  .crud_tbale.manageRoleTypeList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.manageRoleTypeList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
    width: 150px;
  }
  .crud_tbale.manageRoleTypeList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.manageRoleTypeList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    max-width: 150px;
    width: 150px;
  }
  .crud_tbale.manageRoleTypeList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.manageRoleTypeList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 55px;
    max-width: 55px;
  }
  .crud_tbale.manageRoleTypeList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7) {
    background-color: #f9f9f9;
  }
`;
