import styled from "styled-components";

export const NetPartList = styled.div`
  .crud_tbale.net-part-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 150px;
  }
  .crud_tbale.net-part-list div[id*="cell-1"] {
    min-width: 150px;
  }
  .net-part-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }

  .crud_tbale.net-part-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.net-part-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 140px;
  }
  .crud_tbale.net-part-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.net-part-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 120px;
    max-width: 160px;
  }
  .crud_tbale.net-part-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.net-part-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 140px;
  }
  .crud_tbale.net-part-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.net-part-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 110px;
    max-width: 140px;
  }
  .crud_tbale.net-part-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.net-part-list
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
    min-width: 90px;
    max-width: 90px;
  }
  .crud_tbale.net-part-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
`;
