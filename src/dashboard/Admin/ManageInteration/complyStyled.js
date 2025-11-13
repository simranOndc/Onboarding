import styled from "styled-components";

export const ComplyListBox = styled.div`
  .complyTbListInside li {padding-left: 6px; padding-right: 6px;text-transform:capitalize}
  .complyTbListInside li:nth-child(1) {flex-basis: 5%; min-width: 50px;}
  .complyTbListInside li:nth-child(2) {flex-basis: 45%; min-width: 250px;}
  .complyTbListInside li:nth-child(3) {flex-basis: 15%; min-width: 100px;}
  .complyTbListInside li:nth-child(4) {flex-basis: 15%; min-width: 120px;}
  .complyTbListInside li:nth-child(5) {flex-basis: 15%; min-width: 120px;}
  .complyTbListInside li:nth-child(6) {flex-basis: 10%; min-width: 120px;}
  .complyTbListInside li:nth-child(7) {flex-basis: 10%; min-width: 80px;}

  //.complyTbListInside.tablehead li:nth-child(3), .complyTbListInside.tablehead li:nth-child(7) {opacity: 0;}

  .complyTbListInsideRow li:nth-child(1) {flex-basis: 5%; min-width: 50px;}
  .complyTbListInsideRow li:nth-child(2) {flex-basis: 40%; min-width: 250px;}
  .complyTbListInsideRow li:nth-child(3) {flex-basis: 10%; min-width: 100px;}
  .complyTbListInsideRow li:nth-child(4) {flex-basis: 15%; min-width: 120px;}
  .complyTbListInsideRow li:nth-child(5) {flex-basis: 10%; min-width: 120px;}
  .complyTbListInsideRow li:nth-child(6) {flex-basis: 10%; min-width: 120px;}
  .complyTbListInsideRow li:nth-child(7) {flex-basis: 10%; min-width: 80px;}

  .complyTbListInside.operation-list li:nth-child(4) {flex-basis: 15%; min-width: 120px;}
  .complyTbListInside.operation-list li:nth-child(5) {flex-basis: 20%; min-width: 120px;}
  .complyTbListInside.operation-list li:nth-child(6) {flex-basis: 10%; min-width: 80px;}

  



  .complyFileUpload .uploadLabel {display: none;}

  .crud_tbale.complyList div[class*="_TableRow"] > div {
    padding: 20px 0;
    min-height: 72px;
  }
  .crud_tbale.complyList div[class*="_TableHeadRow"] {
    color: #333333;
    font-size: 14px;
    min-height: 44px;
  }
  .crud_tbale.complyList div[class*="_TableHeadRow"] div[role*="columnheader"],
  .crud_tbale.complyList div[class*="_TableRow"] div:not(:first-child) {
    justify-content: center;
  }
  .crud_tbale.complyList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    text-align: left;
    margin: 0 10px;
    min-width: 158px;
    max-width: 158px;
    color: #606161;
  }
  .crud_tbale.complyList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }

  .crud_tbale.complyList div[id*="cell-1"] {
    text-align: left;
    justify-content: center;
    align-items: center;
    margin: 0 10px;
    min-width: 158px;
    max-width: 158px;
    font-weight: bold;
    font-size: 16px;
  }
  .crud_tbale.complyList div[id*="cell-1"] div:first-child {
    white-space: normal;
  }
  .crud_tbale.complyList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.complyList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 100px;
  }
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    color: #00aeef;
    text-decoration: underline;
  }
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    color: #E12E2E;
    text-decoration: underline;
  }

  .crud_tbale.complyList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 100px;
  }
  .crud_tbale.complyList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 100px;
  }
  .crud_tbale.complyList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 100px;
  }
  .crud_tbale.complyList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 100px;
  }
  .crud_tbale.complyList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 100px;
  }
  .crud_tbale.complyList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 140px;
  }
  .crud_tbale.complyList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.complyList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 170px;
  }

  /* complyTbListInside */
  .crud_tbale.complyTbListInside div[class*="_TableRow"] > div {
    padding: 15px 0;
    min-height: 72px;
  }
  .crud_tbale.complyTbListInside div[class*="_TableRow"] > div:first-child,
  .crud_tbale.complyTbListInside div[class*="_TableHeadRow"] > div:first-child {
    max-width: 70px;
    flex: 0 0 70px;
    position: absolute;
    right: 50px;
    z-index: 9;
  }
  .crud_tbale.complyTbListInside div[class*="_TableRow"] > div:first-child button {
    width: 18px;
    height: 18px;
    border: 2px solid #00aeef;
    color: #00aeef;
    border-radius: 50%;
    margin: 0 auto;
    &:hover,
    &:focus {
      background: #00aeef;
      color: #ffffff;
    }
    svg {
      width: 14px;
      height: 14px;
      transform: rotate(90deg) translate(0px, 0px);
    }
  }
  .crud_tbale.complyTbListInside
    div[class*="_TableRow"]
    > div:first-child
    button[aria-label*="Collapse"] {
    background: #00aeef;
    color: #ffffff;
    svg {
      transform: rotate(180deg) translate(0px, 0px);
    }
  }

  .crud_tbale.complyTbListInside
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    text-align: left;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
  }
  .crud_tbale.complyTbListInside
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }

  .crud_tbale.complyTbListInside div[id*="cell-1"] {
    text-align: left;
    justify-content: flex-start;
    align-items: center;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
  }
  .crud_tbale.complyTbListInside div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.complyTbListInside
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2)
    div:first-child {
    white-space: normal;
  }

  .crud_tbale.complyTbListInside
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.complyTbListInside
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 500px;
  }
  .crud_tbale.complyTbListInside
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.complyTbListInside
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.complyTbListInside
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.complyTbListInside
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.complyTbListInside
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.complyTbListInside
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.complyTbListInside
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.complyTbListInside
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.complyTbListInside
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.complyTbListInside
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.complyTbListInside
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4),
  .crud_tbale.complyTbListInside
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    [data-tag*="allowRowEvents"] {
      width: 100%;
    }
    div:first-child {
      white-space: initial;
      overflow: initial;
      text-overflow: initial;
    }
  }
  .crud_tbale.complyTbListInside div[role*="rowgroup"] div[class*="_ExpanderRow"] {
    margin-top: 0;
    border-bottom: 1px solid rgba(0, 0, 0, 0.12);
    padding: 0 60px;
  }
`;
