import styled from "styled-components";

export const AdmindashActivity = styled.div`
  .crud_tbale.dash-oper-activity
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.dash-oper-activity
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
    min-width: 90px;
    max-width: 90px;
  }
  .crud_tbale.dash-oper-activity
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
`;
