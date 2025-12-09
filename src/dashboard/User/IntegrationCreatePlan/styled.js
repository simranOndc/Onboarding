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
  width: 285px;
`;

export const ServiceProviderBox = styled.div`
  .crud_tbale.serviceProviderList div[class*="_TableBody"] .rdt_ExpanderRow {
    width: ${(_) => _.tableWidth + "px"};
  }

  .crud_tbale.serviceProviderList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    text-align: center;
    margin: 0 !important;
    min-width: 45px !important;
    z-index: 1;
  }
  .crud_tbale.serviceProviderList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.serviceProviderList div[id*="cell-1"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
  }
  .crud_tbale.serviceProviderList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }

  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.serviceProviderList
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .serviceProviderList.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.serviceProviderList div[class*="_ExpanderRow"] {
    background: #fafafa;
    border: 1px solid #bbd6eb;
    width: 100%;
  }
  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.serviceProviderList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 50px;
    max-width: 120px;
  }
  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.serviceProviderList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 100px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.serviceProviderList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 100px;
  }
  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.serviceProviderList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 140px;
  }
  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.serviceProviderList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 70px;
  }
  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.serviceProviderList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 200px;
    text-align: center;
    justify-content: center;
  }

  .crud_tbale.serviceProviderList.spList2 div[class*="_ExpanderRow"] {
    background: #fafafa;
    border: 1px solid #bbd6eb;
  }
  .crud_tbale.serviceProviderList.spList2
    .inner-list
    [role="row"].rdt_TableHeadRow {
    background: rgba(0, 174, 239, 0.1);
  }
  .crud_tbale.serviceProviderList.spList2
    .inner-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.serviceProviderList.spList2
    .inner-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.serviceProviderList.spList2
    .inner-list
    div[class*="_TableCell"]:nth-child(2),
  .crud_tbale.serviceProviderList.spList2
    .inner-list
    div[class*="_TableCell"]:last-child {
    background: transparent;
  }
  .crud_tbale.serviceProviderList.spList2
    .inner-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.serviceProviderList.spList2
    .inner-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4),
  .crud_tbale.serviceProviderList.spList2
    .inner-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.serviceProviderList.spList2
    .inner-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: initial;
  }
  .serviceProviderList.spList2 .inner-list [role="row"].rdt_TableRow {
    background: #fafafa;
  }

  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background: #f9f9f9;
  }

  .crud_tbale.serviceProviderList.spList4 div[class*="_TableHeadRow"] {
    background: #ebf6fd;
  }

  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background: #ebf6fd;
  }

  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.serviceProviderList.spList2
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 70px;
    max-width: 70px;
    text-align: center;
    justify-content: center;
  }
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.serviceProviderList.spList3
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    position: sticky;
    min-width: 220px;
    max-width: 220px;
  }

  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    max-width: 220px;
  }
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 150px;
    max-width: 150px;
  }
  // .crud_tbale.serviceProviderList.spList4
  //   div[class*="_TableHeadRow"]
  //   > div[class*="_TableCol"]:last-child,
  // .crud_tbale.serviceProviderList.spList4
  //   div[class*="_TableBody"]
  //   div[class*="_TableCell"]:last-child {
  //   min-width: 120px;
  //   max-width: 145px;
  // }

  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.serviceProviderList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 200px;
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
  }
  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background: #f9f9f9;
    margin-left: auto;
  }

  .crud_tbale.serviceProviderList.spList1
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.serviceProviderList.spList1
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    max-width: 40% !important;
  }
  .crud_tbale.serviceProviderList.spList1
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.serviceProviderList.spList1
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    display: flex;
    justify-content: center;
    max-width: 30% !important;
    min-width: 120px !important;
  }
  .crud_tbale.serviceProviderList.spList1
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.serviceProviderList.spList1
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    display: flex;
    justify-content: center;
    max-width: 20% !important;
    min-width: 100px !important;
  }

  @media (max-width: 767px) {
    .crud_tbale div[class*="_TableRow"] > div > div:first-child {
      white-space: normal;
      overflow: auto;
      text-overflow: initial;
    }
    .crud_tbale.serviceProviderList.spList2
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:last-child,
    .crud_tbale.serviceProviderList.spList2
      div[class*="_TableBody"]
      div[class*="_TableCell"]:last-child {
      min-width: 50px;
    }
    .crud_tbale.serviceProviderList.spList3
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:last-child,
    .crud_tbale.serviceProviderList.spList3
      div[class*="_TableBody"]
      div[class*="_TableCell"]:last-child {
      min-width: 60px;
    }
    .crud_tbale.serviceProviderList
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(2),
    .crud_tbale.serviceProviderList
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(2) {
      min-width: 30px;
      width: 30px !important;
      max-width: 30px;
    }
    .crud_tbale.serviceProviderList.spList3
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(3),
    .crud_tbale.serviceProviderList.spList3
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(3) {
      min-width: 230px !important;
      width: 230px !important;
      max-width: 230px !important;
    }
    .crud_tbale.serviceProviderList.spList3
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(4),
    .crud_tbale.serviceProviderList.spList3
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(4) {
      min-width: 230px !important;
      width: 230px !important;
      max-width: 230px !important;
    }
    .crud_tbale.serviceProviderList.spList3
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(5),
    .crud_tbale.serviceProviderList.spList3
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(5) {
      min-width: 130px !important;
      width: 130px !important;
      max-width: 130px !important;
    }
  }
  @media (max-width: 460px) {
    .crud_tbale.serviceProviderList
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:last-child,
    .crud_tbale.serviceProviderList
      div[class*="_TableBody"]
      div[class*="_TableCell"]:last-child {
      position: static;
    }
    .crud_tbale.serviceProviderList
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(2),
    .crud_tbale.serviceProviderList
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(2) {
      width: 80px !important;
      max-width: 80px;
    }
  }
`;

export const UserInput = styled.div`
  width: 100%;
  margin-bottom: 24px;
  background-color: #ffffff;
  position: relative;
  input {
    height: 44px;
    border: 1px solid rgba(97, 96, 96, 0.2);
    border-radius: 4px;
    width: 100%;
    font-size: 0.875rem;
    line-height: 1.5rem;
    color: #606161;
    padding: 11px 12px;
    background-color: #ffffff;

    ~ label {
      font-size: 14px;
      line-height: 20px;
      left: 12px;
      top: 50%;
      transform: translateY(-50%);
      position: absolute;
      transition: all 0.2s;
      cursor: text;
      color: rgba(96, 97, 97, 0.5);
      background-color: #ffffff;
      pointer-events: none;
      text-overflow: ellipsis;
      overflow: hidden;
      white-space: nowrap;
    }
    &:focus {
      border-color: #00aeef;
    }
    &:focus,
    &:not(:placeholder-shown) {
      ~ label {
        transform: translateY(-11px);
        z-index: 1;
        top: 0;
      }
    }
  }
  &.input-h-52 {
    input {
      height: 52px;
    }
  }
  &.disabled {
    pointer-events: none;
    input {
      background-color: rgba(240, 240, 240, 0.2);
      color: rgba(96, 97, 97, 0.5);
      &:focus,
      &:not(:placeholder-shown) {
        border-color: rgba(97, 96, 96, 0.2);
      }
    }
  }
  &.ondc-error {
    input {
      border-color: #e12e2e;
    }
  }
  .ondc-error-msg {
    padding-top: 4px;
    font-size: 14px;
    line-height: 20px;
  }
  .ondc-required {
    color: #e12e2e;
    top: -0.3em;
  }

  @media (max-width: 767px) {
    &.padding-right-9 {
      input {
        padding-right: 125px;
      }
    }
  }
`;
