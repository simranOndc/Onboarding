import styled from "styled-components";

export const NetworkList = styled.div`
  .crud_tbale.network-list div[class*="_TableHeadRow"] {
    color: #333333;
  }
  .crud_tbale.network-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"],
  .crud_tbale.network-list div[class*="_TableBody"] div[data-column-id="1"] {
    min-width: 180px;
    max-width: 220px;
  }
  .network-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
`;
