import styled from "styled-components";

export const InterestLevelBox = styled.div`
  .crud_tbale.interest-request div[class*="_TableHeadRow"] > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.interest-request
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.interest-request.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.interest-request
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.interest-request
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 30px;
    width: 30px;
    max-width: 30px;
  }
  .crud_tbale.interest-request
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.interest-request
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.interest-request
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.interest-request
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
  }
  .crud_tbale.interest-request
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.interest-request
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    max-width: 150px;
    min-width: 110px;
  }
  .crud_tbale.interest-request
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.interest-request
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    max-width: 150px;
    min-width: 100px;
  }
  .crud_tbale.interest-request
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.interest-request
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    max-width: 150px;
    min-width: 150px;
  }
`;

export const EnvirornmentAccessExpendableBox = styled.div`
  .crud_tbale.env-access-inner div[class*="_TableHeadRow"] > div:nth-child(1) {
    display: flex;
  }
  .crud_tbale.env-access-inner
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: flex;
  }
  .crud_tbale.env-access-inner div[class*="rdt_TableHeadRow"] {
    background-color: rgba(0, 174, 239, 0.1);
  }
  .crud_tbale.env-access-inner
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    margin: 0 !important;
    min-width: 50px;
    max-width: 50px;
    width: 50px;
    padding-left: 10px;
    padding-right: 10px;
  }
  .crud_tbale.env-access-inner
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    .crud_tbale.env-access-inner
    div[id*="cell-1"] {
    margin: 0;
    min-width: 50px;
    max-width: 50px;
    width: 50px;
    padding-left: 10px;
    padding-right: 10px;
  }
  .crud_tbale.env-access-inner div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }

  .crud_tbale.env-access-inner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.env-access-inner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 120px;
    max-width: 100%;
    width: initial;
  }
  .crud_tbale.env-access-inner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.env-access-inner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 120px;
    max-width: 100%;
    width: initial;
  }
  .crud_tbale.env-access-inner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.env-access-inner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
    max-width: 100%;
    width: initial;
  }
  .crud_tbale.env-access-inner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.env-access-inner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 120px;
    max-width: 100%;
    width: initial;
  }
  .crud_tbale.env-access-inner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.env-access-inner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 120px;
    max-width: 100%;
    width: initial;
  }
  .crud_tbale.env-access-inner
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.env-access-inner
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    max-width: 80px;
    min-width: 80px;
    width: initial;
    justify-content: center;
  }
`;
