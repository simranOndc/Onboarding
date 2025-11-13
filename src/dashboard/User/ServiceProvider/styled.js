import styled from "styled-components";

export const EditPopUpOpen = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 200 + "px"};
  width: 195px;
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
    max-width: 50px;
  }
  .crud_tbale.serviceProviderList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.serviceProviderList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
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
    max-width: 250px;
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
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.serviceProviderList.spList4
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 120px;
    max-width: 120px;
  }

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
`;
