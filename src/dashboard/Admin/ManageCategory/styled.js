import styled from "styled-components";

export const CategoryTableListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 100 + "px"};
  width: 140px;
`;

export const CategoryTableList = styled.div`
  .crud_tbale.categoryList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 100px;
    max-width: 120px;
  }
  .crud_tbale.categoryList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    // justify-content: center;
    // align-items: center;
  }

  .crud_tbale.categoryList div[id*="cell-1"] {
    min-width: 100px;
    max-width: 120px;
  }

  .crud_tbale.categoryList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .categoryList.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }

  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.categoryList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.categoryList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.categoryList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 160px;
    // max-width: 200px;
  }
  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.categoryList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 130px;
    max-width: 150px;
  }
  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.categoryList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 120px;
    max-width: 150px;
  }
  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.categoryList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 90px;
    max-width: 120px;
  }
  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.categoryList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 120px;
    max-width: 150px;
  }
  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(9),
  .crud_tbale.categoryList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(9) {
    min-width: 120px;
    max-width: 150px;
  }
  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.categoryList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    margin: 0;
    min-width: 60px;
    max-width: 60px;
    z-index: 1;
    justify-content: center;
  }
  .crud_tbale.categoryList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
`;
