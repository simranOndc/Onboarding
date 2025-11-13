import styled from "styled-components";

export const BIListBox = styled.div`
  .crud_tbale.BIList div[class*="rdt_TableHeadRow"] > div[data-column-id="1"] {
    text-align: left;
    min-width: 90px;
    max-width: 90px;
    z-index: 1;
  }
  .crud_tbale.BIList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.BIList div[id*="cell-1"] {
    text-align: left;
    z-index: 1;
    justify-content: left;
    padding-left: 12px;
    align-items: center;
    min-width: 90px;
    max-width: 90px;
  }
  .crud_tbale.BIList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
    text-align: center;
  }
  .crud_tbale.BIList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.BIList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale.BIList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.BIList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.BIList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.BIList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 130px;
    max-width: 130px;
  }
  .crud_tbale.BIList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.BIList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.BIList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.BIList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.BIList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.BIList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 170px;
    max-width: 170px;
    text-align: center;
    justify-content: center;
  }
`;

export const IJourneyListBox = styled.div`
  .crud_tbale.IJList div[class*="_TableRow"] > div {
    padding: 20px 0;
    min-height: 72px;
  }
  .crud_tbale.IJList div[class*="_TableHeadRow"] {
    color: #333333;
    font-size: 14px;
    min-height: 44px;
  }
  .crud_tbale.IJList div[class*="rdt_TableHeadRow"] > div[data-column-id="1"] {
    text-align: left;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
  }
  .crud_tbale.IJList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }

  .crud_tbale.IJList div[id*="cell-1"] {
    text-align: left;
    justify-content: center;
    align-items: center;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
    font-weight: bold;
    color: #333333;
  }
  .crud_tbale.IJList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.IJList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.IJList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 165px;
    font-size: 16px;
    font-weight: 700;
    color: #606161;
  }
  .crud_tbale.IJList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2)
    div:first-child {
    white-space: normal;
  }

  .crud_tbale.IJList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.IJList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 165px;
  }
  .crud_tbale.IJList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.IJList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 165px;
  }
  .crud_tbale.IJList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.IJList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 165px;
  }
  .crud_tbale.IJList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.IJList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 165px;
  }
  .crud_tbale.IJList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.IJList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 165px;
  }

  .crud_tbale.tbListWInput div[class*="_TableRow"] > div {
    padding: 15px 0;
    min-height: 72px;
  }
  .crud_tbale.tbListWInput div[class*="_TableRow"] > div:first-child,
  .crud_tbale.tbListWInput div[class*="_TableHeadRow"] > div:first-child {
    order: 5;
    max-width: 70px;
    flex: 0 0 70px;
  }
  .crud_tbale.tbListWInput div[class*="_TableRow"] > div:first-child button {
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
  .crud_tbale.tbListWInput
    div[class*="_TableRow"]
    > div:first-child
    button[aria-label*="Collapse"] {
    background: #00aeef;
    color: #ffffff;
    svg {
      transform: rotate(180deg) translate(0px, 0px);
    }
  }

  .crud_tbale.tbListWInput
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    text-align: left;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
  }
  .crud_tbale.tbListWInput
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }

  .crud_tbale.tbListWInput div[id*="cell-1"] {
    text-align: left;
    justify-content: flex-start;
    align-items: center;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
  }
  .crud_tbale.tbListWInput div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2)
    div:first-child {
    white-space: normal;
  }

  .crud_tbale.tbListWInput
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 300px;
  }
  .crud_tbale.tbListWInput
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 220px;
    max-width: 220px;
  }
  .crud_tbale.tbListWInput
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 220px;
    max-width: 220px;
  }
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4),
  .crud_tbale.tbListWInput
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
  .crud_tbale.tbListWInput div[role*="rowgroup"] div[class*="_ExpanderRow"] {
    margin-top: -1px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  }
  .datePopFixed {
    .react-datepicker-popper {
      position: fixed !important;
      inset: 50% 0 0 50% !important;
      transform: translate3d(-50%, -50%, 0px) !important;
      padding-bottom: 0 !important;
      padding-top: 0 !important;
      width: 242px;
      z-index: 999;
    }
    .react-datepicker-popper:before {
      content: "";
      display: block;
      left: 0;
      top: 0;
      position: fixed;
      background: rgba(0, 0, 0, 0.4);
      width: 200vw;
      height: 200vh;
      transform: translate(-50%, -50%);
    }
    .react-datepicker__triangle {
      display: none !important;
    }
  }
`;

export const ComplyListBox = styled.div`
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
    margin: 0 10px 0 0;
    min-width: 168px;
    max-width: 168px;
    color: #606161;
    background-color: #fff;
    border-right: 1px solid rgba(0, 0, 0, 0.12);
  }
  .crud_tbale.complyList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }

  .crud_tbale.complyList div[id*="cell-1"] {
    padding-right: 10px;
    text-align: left;
    justify-content: center;
    align-items: center;
    margin: 0 10px;
    min-width: 158px;
    max-width: 158px;
    font-weight: bold;
    font-size: 16px;
    border-right: 1px solid rgba(0, 0, 0, 0.12);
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
    color: #e12e2e;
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

  /* tbListWInput */
  .crud_tbale.tbListWInput div[class*="_TableRow"] > div {
    padding: 15px 0;
    min-height: 72px;
  }
  .crud_tbale.tbListWInput div[class*="_TableRow"] > div:first-child,
  .crud_tbale.tbListWInput div[class*="_TableHeadRow"] > div:first-child {
    order: 5;
    max-width: 70px;
    flex: 0 0 70px;
  }
  .crud_tbale.tbListWInput div[class*="_TableRow"] > div:first-child button {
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
  .crud_tbale.tbListWInput
    div[class*="_TableRow"]
    > div:first-child
    button[aria-label*="Collapse"] {
    background: #00aeef;
    color: #ffffff;
    svg {
      transform: rotate(180deg) translate(0px, 0px);
    }
  }

  .crud_tbale.tbListWInput
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    text-align: left;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
  }
  .crud_tbale.tbListWInput
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }

  .crud_tbale.tbListWInput div[id*="cell-1"] {
    text-align: left;
    justify-content: flex-start;
    align-items: center;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
  }
  .crud_tbale.tbListWInput div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2)
    div:first-child {
    white-space: normal;
  }

  .crud_tbale.tbListWInput
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 300px;
  }
  .crud_tbale.tbListWInput
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 220px;
    max-width: 220px;
  }
  .crud_tbale.tbListWInput
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 220px;
    max-width: 220px;
  }
  .crud_tbale.tbListWInput
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4),
  .crud_tbale.tbListWInput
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
  .crud_tbale.tbListWInput div[role*="rowgroup"] div[class*="_ExpanderRow"] {
    margin-top: -1px;
    border-bottom: 1px solid rgba(0, 0, 0, 0.12);
  }
`;

export const EditPopUpOpen = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 130 + "px"};
  width: 220px;
`;
