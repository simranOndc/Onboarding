import styled from "styled-components";

export const ApiTableList = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 200 + "px"};
  width: 220px;
`;

export const NpViewIntTable = styled.div`
  .crud_tbale.np-view-int-tb div[class*="_TableHeadRow"] > div:nth-child(1),
  .crud_tbale.np-view-int-tb
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.np-view-int-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.np-view-int-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 120px;
  }
  .crud_tbale.np-view-int-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.np-view-int-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 120px;
  }
  .crud_tbale.np-view-int-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.np-view-int-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 100px;
    max-width: 140px;
  }
  .crud_tbale.np-view-int-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.np-view-int-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 100px;
    max-width: 140px;
  }
  .crud_tbale.np-view-int-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.np-view-int-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 120px;
    max-width: 140px;
  }
  .crud_tbale.np-view-int-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.np-view-int-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 120px;
    max-width: 180px;
  }
  .crud_tbale.np-view-int-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.np-view-int-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 120px;
    max-width: 140px;
  }

  .crud_tbale.np-view-int-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.np-view-int-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 60px;
    max-width: 60px;
  }
  .crud_tbale.np-view-int-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }

  .crud_tbale.view-sp-table div[class*="_TableHeadRow"] {
    background-color: rgba(0, 174, 239, 0.1);
  }
  .crud_tbale.view-sp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: transparent;
  }
  .crud_tbale.view-sp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.view-sp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale.view-sp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.view-sp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.view-sp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.view-sp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: initial;
  }
  .crud_tbale.view-sp-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.view-sp-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: initial;
    position: static;
    margin-inline: 10px;
    justify-content: flex-start;
    text-align: left;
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
