import styled from "styled-components";

export const DemoRequestTableList = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + _.kebabHeight
      ? _.coorY + "px"
      : _.coorY - (_.kebabHeight - 150) + "px"};
  width: 220px;
`;

export const DemoRequestTable = styled.div`
  .crud_tbale.demoRequest
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.demoRequest
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 70px;
    max-width: 70px;
  }
  .crud_tbale.demoRequest
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1) {
    background-color: #f9f9f9;
  }

  .crud_tbale.demoRequest div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .demoRequest.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }

  .crud_tbale.demoRequest
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.demoRequest
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }

  .crud_tbale.demoRequest
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.demoRequest
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 250px;
    width: 250px !important;
    max-width: 250px;
  }

  .crud_tbale.demoRequest
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.demoRequest
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    width: 150px !important;
    max-width: 150px;
  }

  .crud_tbale.demoRequest
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.demoRequest
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    width: 150px !important;
    max-width: 150px;
  }
  .crud_tbale.demoRequest
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.demoRequest
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    width: 150px !important;
    max-width: 150px;
  }
`;

export const DemoRequestListTable = styled.div`
  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    display: none;
  }

  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }

  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }

  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
    max-width: 160px;
  }

  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 220px;
  }
  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 180px;
  }
  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 120px;
    max-width: 140px;
  }
  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 55px;
    max-width: 55px !important;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.demoRequestList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.demoRequestList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;

export const DemoRequestHistoryTable = styled.div`
  .crud_tbale.demoRequestHistory
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.demoRequestHistory
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    display: none;
  }

  .crud_tbale.demoRequestHistory
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.demoRequestHistory
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
    width: 150px !important;
    max-width: 150px;
  }

  .crud_tbale.demoRequestHistory
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.demoRequestHistory
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
    width: 150px !important;
    max-width: 150px;
  }

  .crud_tbale.demoRequestHistory
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.demoRequestHistory
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    width: 150px !important;
    max-width: 150px;
  }
  .crud_tbale.demoRequestHistory
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.demoRequestHistory
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 250px;
  }
  .crud_tbale.demoRequestHistory
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.demoRequestHistory
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    width: 150px !important;
    max-width: 150px;
  }
  .crud_tbale.demoRequestHistory
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.demoRequestHistory
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 150px;
  }
  .crud_tbale.demoRequestHistory
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.demoRequestHistory
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 150px;
    width: 150px !important;
    max-width: 150px;
  }
`;
