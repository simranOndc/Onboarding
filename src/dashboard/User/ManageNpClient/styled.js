import styled from "styled-components";

export const ApiTableList = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + _.kebabHeight
      ? _.coorY + "px"
      : _.coorY - (_.kebabHeight - 150) + "px"};
  width: 220px;
`;

export const NplistTable = styled.div`
  .crud_tbale.np-list-tb div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }

  .crud_tbale.np-list-tb div[class*="_TableHeadRow"] > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .np-list-tb.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.np-list-tb div[class*="_ExpanderRow"] {
    background: #fafafa;
    border: 1px solid #bbd6eb;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 100px;
    max-width: 120px;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 100px;
    max-width: 160px;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 100px;
    max-width: 160px;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 70px;
    max-width: 70px;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }

  .np-mapped-list {
    [role="table"].rdt_Table,
    [role="table"].rdt_Table > div {
      background: #fafafa;
    }
    &.crud_tbale {
      [role="row"].rdt_TableHeadRow {
        background: rgba(0, 174, 239, 0.1);
        > div[class*="_TableCol"]:last-child {
          background: transparent;
          min-width: 120px;
          max-width: 120px;
        }
      }
      [role="row"].rdt_TableRow {
        background: #fafafa;
        > div[class*="_TableCell"]:last-child {
          background: #fafafa;
          min-width: 120px;
          max-width: 120px;
        }
      }
    }

    &.crud_tbale div[class*="_TableRow"]:last-child {
      border-bottom: 1px solid rgba(0, 0, 0, 0.12);
    }
  }
`;

export const UnmapNplistTable = styled.div`
  .crud_tbale.unmap-np-list-tb div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }

  .crud_tbale.unmap-np-list-tb div[class*="_TableHeadRow"] > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .unmap-np-list-tb.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.unmap-np-list-tb div[class*="_ExpanderRow"] {
    background: #fafafa;
    border: 1px solid #bbd6eb;
  }
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 160px;
  }
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
    max-width: 170px;
  }
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 100px;
    max-width: 160px;
  }
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 100px;
    max-width: 160px;
  }
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.unmap-np-list-tb
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 165px;
    max-width: 165px;
    text-align: center;
    justify-content: center;
    align-items: center;
  }
  .np-mapped-list {
    [role="table"].rdt_Table,
    [role="table"].rdt_Table > div {
      background: #fafafa;
    }
    &.crud_tbale {
      [role="row"].rdt_TableHeadRow {
        background: rgba(0, 174, 239, 0.1);
        > div[class*="_TableCol"]:last-child {
          background: transparent;
          min-width: 120px;
          max-width: 120px;
        }
      }
      [role="row"].rdt_TableRow {
        background: #fafafa;
        > div[class*="_TableCell"]:last-child {
          background: #fafafa;
          min-width: 120px;
          max-width: 120px;
        }
      }
    }

    &.crud_tbale div[class*="_TableRow"]:last-child {
      border-bottom: 1px solid rgba(0, 0, 0, 0.12);
    }
  }
`;
