import styled from "styled-components";

export const NpProfileStyled = styled.div`
  .crud_tbale.npProfileTable
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.npProfileTable
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    min-width: 50px;
    width: 50px !important;
    max-width: 50px;
  }
`