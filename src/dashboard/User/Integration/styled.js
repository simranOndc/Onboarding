import styled from "styled-components";

export const ListIntrestTableList = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + _.kebabHeight
      ? _.coorY + "px"
      : _.coorY - (_.kebabHeight - 150) + "px"};
  width: 220px;
`;

export const EditPopUpOpen = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 130 + "px"};
  width: 220px;
`;

export const SubmitInterestDropDown = styled.span`
  position: fixed;
  right: ${(_) => _.coorXBtn + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorYBtn + 300
      ? _.coorYBtn + "px"
      : _.coorYBtn - 130 + "px"};
`;

export const TableWrapper = styled.div`
  .crud_tbale
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"]:nth-child(1) {
    min-width: 50px;
    max-width: 50px;
    display: flex;
    justify-content: center;
  }
  .crud_tbale
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"]:nth-child(7) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale div[class*="_TableHeadRow"] > div[class*="_TableCol"]:last-child,
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"]:last-child {
    min-width: 120px;
    max-width: 120px;
  }
  .crud_tbale
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child
    span.relative
    + span {
    position: absolute;
    right: -3px;
    top: calc(50% - 12px);
  }
  .crud_tbale
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child
    span.relative {
    margin-right: 16px;
  }
  .crud_tbale
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child
    span.relative
    svg {
    flex-shrink: 0;
  }
  .crud_tbale
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child
    span.relative
    a {
    padding: 0;
    display: flex;
    align-items: center;
  }
  .crud_tbale div[class*="_TableHeadRow"] > div[class*="_TableCol"] div,
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"] > div {
    white-space: normal;
  }
  .crud_tbale div[class*="_TableHeadRow"] > div[class*="_TableCol"],
  .crud_tbale div[class*="_TableBody"] div[class*="_TableCell"] {
    min-width: auto;
  }
`;
