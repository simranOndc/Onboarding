import styled from "styled-components";

export const RoleTableListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 100 + "px"};
  width: 210px;
`;

export const RoleTableList = styled.div`
  .crud_tbale.roleList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 90px;
    max-width: 110px;
  }

  .crud_tbale.roleList div[id*="cell-1"] {
    min-width: 90px;
    max-width: 110px;
  }

  .crud_tbale.roleList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .roleList.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.roleList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.roleList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 180px;
  }
  .crud_tbale.roleList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.roleList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 100px;
    max-width: 140px;
  }
  .crud_tbale.roleList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.roleList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
    max-width: 170px;
  }
  .crud_tbale.roleList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.roleList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 120px;
    max-width: 170px;
  }
  .crud_tbale.roleList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.roleList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 120px;
    max-width: 170px;
  }
  .crud_tbale.roleList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.roleList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 70px;
    max-width: 80px;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.roleList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.roleList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;

export const CheckBoxPartial = styled.div`
  &.partial-selected {
    .gray-mark {
      position: absolute;
      left: 0;
      top: 0;
      z-index: 1;
    }
  }
`;
