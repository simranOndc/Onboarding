import styled from "styled-components";

export const NPCompList = styled.div`
  .crud_tbale.np-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.np-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    min-width: 160px;
  }
  .crud_tbale.np-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.np-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 160px;
  }
  .crud_tbale.np-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.np-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 130px;
  }
  .crud_tbale.np-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.np-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 100px;
    max-width: 150px;
  }
  .crud_tbale.np-comp-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.np-comp-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 180px;
  }
`;
