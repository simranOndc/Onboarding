import styled from "styled-components";

export const NPSubmitInt = styled.div`
  .t-heading {
    margin-bottom: 4px;
    font-weight: 700;
    font-size: 12px;
  }
  @media (min-width: 768px) {
    .t-heading {
      display: none;
    }
    .crud_tbale.np-submit-int
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(1),
    .crud_tbale.np-submit-int
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(1) {
      min-width: 120px;
      max-width: 140px;
    }
    .crud_tbale.np-submit-int
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(2),
    .crud_tbale.np-submit-int
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(2) {
      min-width: 200px;
    }
    .crud_tbale.np-submit-int
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(3),
    .crud_tbale.np-submit-int
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(3) {
      min-width: 200px;
    }
    .crud_tbale.np-submit-int
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(4),
    .crud_tbale.np-submit-int
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(4) {
      min-width: 180px;
    }
    .crud_tbale.np-submit-int
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:last-child,
    .crud_tbale.np-submit-int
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
      min-width: 130px;
      max-width: 130px;
    }
    .crud_tbale.np-submit-int
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:last-child {
      background-color: #f9f9f9;
    }
  }
  @media (max-width: 767px) {
    .crud_tbale.table-mob-view div[class*="_TableHead"] {
      display: none;
    }
    .crud_tbale.table-mob-view > div > div {
      display: block;
    }
    .crud_tbale.table-mob-view div[class*="_TableRow"] {
      display: flex;
      flex-wrap: wrap;
      align-items: flex-start;
      align-content: flex-start;
    }
    .crud_tbale.table-mob-view
      div[class*="_TableRow"]
      div[class*="_TableCell"]:not(:last-child) {
      width: 50%;
      flex: 0 0 50%;
      max-width: 50%;
      margin: 0;
      padding-left: 10px;
      padding-right: 10px;
      min-height: 1px;
    }
    .crud_tbale.table-mob-view
      div[class*="_TableRow"]
      div[class*="_TableCell"]:last-child {
      width: 100%;
      flex: 0 0 100%;
      max-width: 100%;
      margin: 0;
      padding-left: 10px;
      padding-right: 10px;
      min-height: 1px;
    }
    .crud_tbale.table-mob-view
      div[class*="_TableRow"]
      div[class*="_TableCell"]:last-child
      > div {
      width: 100%;
    }
  }
`;
