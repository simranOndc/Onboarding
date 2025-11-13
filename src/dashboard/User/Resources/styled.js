import styled from "styled-components";

export const ResourceListBox = styled.div`
  .crud_tbale.resources-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    text-align: left;
    margin: 0 10px;
    min-width: 30px;
    max-width: 30px;
  }
  .crud_tbale.resources-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }

  .crud_tbale.resources-list div[id*="cell-1"] {
    text-align: left;
    justify-content: center;
    align-items: center;
    margin: 0 10px;
    min-width: 30px;
    max-width: 30px;
  }
  .crud_tbale.resources-list div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.resources-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.resources-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 260px;
  }
  .crud_tbale.resources-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2)
    div:first-child {
    white-space: normal;
  }

  .crud_tbale.resources-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.resources-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 100px;
    max-width: 150px;
  }
  .crud_tbale.resources-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.resources-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 160px;
    max-width: 240px;
  }
  .crud_tbale.resources-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.resources-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 90px;
    max-width: 150px;
  }
  .crud_tbale.resources-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.resources-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 80px;
    max-width: 120px;
  }
`;
