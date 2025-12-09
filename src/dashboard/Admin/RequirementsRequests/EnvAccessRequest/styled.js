import styled from "styled-components";

export const ManageEnvTable = styled.div`
  .crud_tbale.manageResourceList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 30px;
    max-width: 30px;
  }

  .crud_tbale.manageResourceList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[data-column-id="1"] {
    justify-content: center;
    align-items: center;
    min-width: 30px;
    max-width: 30px;
  }

  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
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
    min-width: 150px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 150px;
  }

    .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(10),
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(10) {
    min-width: 140px;
  }

  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.manageResourceList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    margin: 0;
    min-width: 120px;
    max-width: 120px;
    z-index: 1;
    justify-content: center;
  }
  .crud_tbale.manageResourceList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
`;
