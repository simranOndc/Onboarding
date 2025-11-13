import styled from "styled-components";

export const OtherDetailUI = styled.div`
  .crud_tbale.otherDetailTbl div[class*="_TableHeadRow"] > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.otherDetailTbl
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.otherDetailTbl
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.otherDetailTbl
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale.otherDetailTbl
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.otherDetailTbl
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.otherDetailTbl
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.otherDetailTbl
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
    max-width: 150px;
  }
  .crud_tbale.otherDetailTbl
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.otherDetailTbl
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 100px;
    max-width: 120px;
  }
  .crud_tbale.otherDetailTbl
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.otherDetailTbl
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 120px;
    max-width: 160px;
  }
  .crud_tbale.otherDetailTbl
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.otherDetailTbl
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 60px;
    max-width: 60px;
    justify-content: center;
  }
`;

export const AdViewSPList = styled.div`
  .crud_tbale.ad-view-sp-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    display: block;
    min-width: 180px;
  }

  .crud_tbale.ad-view-sp-list div[id*="cell-1"] {
    display: block !important;
    min-width: 180px;
  }

  .crud_tbale.ad-view-sp-list div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }

  .crud_tbale.ad-view-sp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.ad-view-sp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 180px;
  }
  .crud_tbale.ad-view-sp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.ad-view-sp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 120px;
    max-width: 200px;
  }
  .crud_tbale.ad-view-sp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.ad-view-sp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 110px;
    max-width: 140px;
  }
`;
