import styled from "styled-components";

export const ViewCompliancesBox = styled.div`
  .crud_tbale.view-comp-list div[class*="_TableHeadRow"] {
    color: #333333;
    font-size: 14px;
    min-height: 44px;
  }
  .crud_tbale.view-comp-list
    div[class*="_TableHeadRow"]
    div[role*="columnheader"],
  .crud_tbale.view-comp-list div[class*="_TableRow"] div:not(:first-child) {
    justify-content: center;
  }
  .crud_tbale.view-comp-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    text-align: left;
    margin: 0;
    min-width: 168px;
    max-width: 168px;
    color: #606161;
    background: #fff;
    border-right: 1px solid rgba(0, 0, 0, 0.12);
  }
  .crud_tbale.view-comp-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }

  .crud_tbale.view-comp-list div[id*="cell-1"] {
    text-align: left;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 168px;
    max-width: 168px;
    font-weight: bold;
    font-size: 16px;
    border-right: 1px solid rgba(0, 0, 0, 0.12);
    padding-left: 10px;
    padding-right: 10px;
  }
  .crud_tbale.view-comp-list div[id*="cell-1"] div:first-child {
    white-space: normal;
  }
  .crud_tbale.view-comp-list div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.view-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 85px;
  }
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2),
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3),
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    color: #00aeef;
  }
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    color: #e12e2e;
  }

  .crud_tbale.view-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 90px;
  }
  .crud_tbale.view-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 80px;
  }
  .crud_tbale.view-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 90px;
  }
  .crud_tbale.view-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 90px;
  }
  .crud_tbale.view-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 110px;
    max-width: 130px;
    justify-content: center;
  }

  .crud_tbale.view-comp-list
    div[class*="_TableBody"]
    div[class*="_TableRow"]:last-child
    div[class*="_TableCell"]:not(:first-child) {
    color: #333333;
    text-decoration: none;
    font-weight: bold;
  }
`;

export const AdminConfigCompBox = styled.div`
  .complyTbListInside li {
    padding-left: 6px;
    padding-right: 6px;
    text-transform: capitalize;
  }
  .complyTbListInside li:nth-child(1) {
    flex-basis: 5%;
    min-width: 50px;
  }
  .complyTbListInside li:nth-child(2) {
    flex-basis: 40%;
    min-width: 250px;
  }
  .complyTbListInside li:nth-child(3) {
    flex-basis: 15%;
    min-width: 80px;
  }
  .complyTbListInside li:nth-child(4) {
    flex-basis: 15%;
    min-width: 120px;
  }
  .complyTbListInside li:nth-child(5) {
    flex-basis: 15%;
    min-width: 120px;
  }
  .complyTbListInside li:nth-child(6) {
    flex-basis: 10%;
    min-width: 80px;
  }

  .complyFileUpload .uploadLabel {
    display: none;
  }

  .datePopFixed {
    .react-datepicker-popper {
      position: fixed !important;
      inset: 50% 0 0 50% !important;
      transform: translate3d(-50%, -50%, 0px) !important;
      padding-bottom: 0 !important;
      padding-top: 0 !important;
      width: 242px;
      z-index: 999;
    }
    .react-datepicker-popper:before {
      content: "";
      display: block;
      left: 0;
      top: 0;
      position: fixed;
      background: rgba(0, 0, 0, 0.4);
      width: 200vw;
      height: 200vh;
      transform: translate(-50%, -50%);
    }
    .react-datepicker__triangle {
      display: none !important;
    }
  }
`;
