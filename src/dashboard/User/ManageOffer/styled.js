import styled from "styled-components";

export const ApiTableList = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + _.kebabHeight
      ? _.coorY + "px"
      : _.coorY - (_.kebabHeight - 150) + "px"};
  width: 220px;
`;

export const ManageOffer = styled.div`
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    min-width: 80px;
    max-width: 80px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(9),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(9) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(10),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(10) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(11),
  .crud_tbale.manage-offer
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(11) {
    min-width: 70px;
    max-width: 70px;
  }
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.manage-offer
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
  .crud_tbale.manage-offer
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
`;
