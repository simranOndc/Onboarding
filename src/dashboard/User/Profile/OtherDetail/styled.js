import styled from "styled-components";

export const OtherSPList = styled.div`
  .crud_tbale.other-sp-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    display: block;
    min-width: 180px;
  }

  .crud_tbale.other-sp-list div[id*="cell-1"] {
    display: block !important;
    min-width: 180px;
    max-width: initial;
  }

  .crud_tbale.other-sp-list div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }

  .crud_tbale.other-sp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.other-sp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 180px;
    max-width: initial;
  }
  .crud_tbale.other-sp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.other-sp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
    max-width: initial;
  }
  .crud_tbale.other-sp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.other-sp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 120px;
    max-width: initial;
  }
`;
