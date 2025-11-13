import styled from "styled-components";

export const EnvirornmentAccess = styled.div`
  .crud_tbale.envirornmentAccess
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }
  .crud_tbale.envirornmentAccess div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.envirornmentAccess
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.envirornmentAccess
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    min-width: 50px;
    max-width: 50px;
    width: 50px;
  }
  .crud_tbale.envirornmentAccess
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.envirornmentAccess
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale.envirornmentAccess
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.envirornmentAccess
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.envirornmentAccess
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.envirornmentAccess
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
  }
  .crud_tbale.envirornmentAccess
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.envirornmentAccess
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 90px;
  }
  .crud_tbale.envirornmentAccess
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.envirornmentAccess
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 90px;
  }
`;

