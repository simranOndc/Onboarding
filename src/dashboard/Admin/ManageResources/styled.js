import styled from "styled-components";

export const ManageResourceTableList = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 100 + "px"};
  width: 220px;
`;

export const UserBox = styled.div`
  .lower-alpha {
    list-style: lower-alpha;
  }
  .crud_tbale.mapUserList div[class*="_TableBody"] .rdt_ExpanderRow {
    width: ${(_) => _.tableWidth + "px"};
  }
  .crud_tbale.mapUserList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    /* color: #fff; */
    text-align: center;
    margin: 0 !important;
    min-width: 45px !important;
    z-index: 1;
  }
  .crud_tbale.mapUserList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.mapUserList div[id*="cell-1"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 40px !important;
  }
  .crud_tbale.mapUserList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }

  .crud_tbale.mapUserList div[class*="_TableHeadRow"] > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.mapUserList
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .mapUserList.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.mapUserList div[class*="_ExpanderRow"] {
    background: #fafafa;
    border: 1px solid #bbd6eb;
    width: 100%;
  }
  .crud_tbale.mapUserList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.mapUserList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 70px;
    width: 70px !important;
    max-width: 70px;
  }
  .crud_tbale.mapUserList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.mapUserList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 250px;
    width: 250px !important;
    max-width: 250px;
  }
  .crud_tbale.mapUserList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.mapUserList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
  }
  .crud_tbale.mapUserList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.mapUserList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 140px;
  }
  .crud_tbale.mapUserList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.mapUserList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 60px;
    max-width: 60px;
  }
  .crud_tbale.mapUserList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.mapUserList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.mapUserList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.mapUserList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 200px;
    max-width: 200px;
  }
  .crud_tbale.mapUserList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.mapUserList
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
  .crud_tbale.mapUserList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }

  @media (max-width: 767px) {
    .crud_tbale div[class*="_TableRow"] > div:not(:nth-child(2)),
    .crud_tbale
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:not(:nth-child(2)) {
      width: 60px !important;
      max-width: 60px !important;
      min-width: auto !important;
    }
    .crud_tbale div[class*="_TableRow"] > div > div:first-child {
      white-space: normal;
      overflow: auto;
      text-overflow: initial;
    }
    .crud_tbale.mapUserList
      div[class*="_TableHeadRow"]
      > div[class*="_TableCol"]:nth-child(2),
    .crud_tbale.mapUserList
      div[class*="_TableBody"]
      div[class*="_TableCell"]:nth-child(2) {
      min-width: 30px !important;
      width: 30px !important;
      max-width: 30px !important;
    }
  }
`;

export const ManageResourceTable = styled.div`
  .crud_tbale.manageResourceList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="2"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    /* color: #fff; */
    text-align: center;
    margin: 0 !important;
    min-width: 45px !important;
    z-index: 1;
  }
  .crud_tbale.manageResourceList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="16"] {
    position: sticky;
    background-color: #f9f9f9;
    right: 0px;
    /* color: #fff; */
    text-align: center;
    margin: 0 !important;
    min-width: 70px !important;
    z-index: 1;
  }
  .crud_tbale.manageResourceList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="2"]
    > div,
  .crud_tbale.manageResourceList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="16"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.manageResourceList div[id*="cell-2"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 45px;
  }
  .crud_tbale.manageResourceList div[id*="cell-16"] {
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 70px;
  }
  .crud_tbale.manageResourceList div[id*="cell-2"] > div,
  .crud_tbale.manageResourceList div[id*="cell-16"] > div {
    display: block;
    width: 100%;
  }

  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .manageResourceList.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.manageResourceList div[class*="_ExpanderRow"] {
    background: #fafafa;
    border: 1px solid #bbd6eb;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 54px;
    max-width: 54px !important;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 70px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 70px;
    max-width: 100px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 50px;
    max-width: 50px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(9),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(9) {
    min-width: 80px;
    max-width: 80px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(10),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(10) {
    min-width: 60px;
    max-width: 60px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(11),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(11) {
    min-width: 135px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(12),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(12) {
    min-width: 90px;
    max-width: 90px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(13),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(13) {
    min-width: 90px;
    max-width: 90px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(14),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(14) {
    min-width: 120px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(15),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(15) {
    min-width: 90px;
    max-width: 90px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 70px;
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
