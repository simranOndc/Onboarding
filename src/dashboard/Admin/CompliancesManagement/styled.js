import styled from "styled-components";

export const ComplianceBox = styled.div`
  .crud_tbale.complianceList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.complianceList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    margin: 0;
    min-width: 50px;
    max-width: 50px;
    z-index: 1;
  }
  .crud_tbale.complianceList div[id*="cell-1"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 50px;
    max-width: 50px;
  }
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.complianceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 120px;
  }
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.complianceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 120px;
  }
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.complianceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
  }
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.complianceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 80px;
    max-width: 100px;
  }
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.complianceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6),
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.complianceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7),
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.complianceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8),
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(9),
  .crud_tbale.complianceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(9) {
    min-width: 90px;
    max-width: 110px;
  }
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.complianceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 80px;
    max-width: 120px;
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
  }
  .crud_tbale.complianceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }

  // generic table css

  .crud_tbale.genericList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.genericList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.genericList
    div[class*="_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    margin: 0;
    min-width: 50px;
    max-width: 50px;
    z-index: 1;
  }
  .crud_tbale.genericList div[id*="cell-1"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 50px;
    max-width: 50px;
  }
  .crud_tbale.genericList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.genericList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale.genericList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.genericList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3),
  .crud_tbale.genericList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.genericList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4),
  .crud_tbale.genericList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.genericList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5),
  .crud_tbale.genericList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.genericList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 90px;
    max-width: 110px;
  }
  .crud_tbale.genericList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.genericList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 80px;
    max-width: 120px;
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
  }
  .crud_tbale.genericList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }

  --compliant: 50%;
  --due-date: 75%;
  --non-compliant: 100%;

  .pie-chart {
    width: 120px;
    height: 120px;
    background: radial-gradient(circle closest-side, transparent 100%, white 0),
      conic-gradient(
        from 0deg,
        #e12e2e 0%,
        #e12e2e var(--compliant),
        #f29c49 0%,
        #f29c49 var(--due-date),
        #12b76a 0%,
        #12b76a var(--non-compliant)
      );
  }
`;

export const VerifyCompTable = styled.div`
  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    min-width: 100px;
    max-width: 120px;
  }
  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 140px;
  }
  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 120px;
  }
  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 130px;
    max-width: 140px;
  }
  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 100px;
    max-width: 110px;
  }
  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 90px;
    max-width: 120px;
  }
  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 100px;
    max-width: 120px;
    order: 8;
  }
  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 100px;
    max-width: 120px;
    order: 7;
  }

  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 80px;
    max-width: 90px;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
    order: 9;
  }
  .crud_tbale.verify-comp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.verify-comp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;
