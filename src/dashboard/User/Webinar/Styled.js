import styled from "styled-components";

export const WebinarTableListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 200 + "px"};
  width: 140px;
`;

export const WebinarTableList = styled.div`
  .crud_tbale.webinar-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    text-align: center;
    margin: 0 !important;
    min-width: 50px;
    z-index: 1;
    max-width: 50px;
  }
  .crud_tbale.webinar-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.webinar-list div[id*="cell-1"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 50px;
    max-width: 50px;
  }

  .crud_tbale.webinar-list div[id*="cell-1"] > div,
  .crud_tbale.webinar-list div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .webinar-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.webinar-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.webinar-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 220px;
  }
  .crud_tbale.webinar-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.webinar-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
      min-width: 150px;
      max-width: 250px;
  }
  .crud_tbale.webinar-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.webinar-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
      min-width: 150px;
      max-width: 150px;
  } 
  .crud_tbale.webinar-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.webinar-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
      min-width: 150px;
      max-width: 150px;
  } 
`;

export const UpcomingWebinarTableList = styled.div`
  .crud_tbale.upcoming-webinar-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    text-align: center;
    margin: 0 !important;
    min-width: 50px;
    z-index: 1;
    max-width: 50px;
  }
  .crud_tbale.upcoming-webinar-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.upcoming-webinar-list div[id*="cell-1"] {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 50px;
    max-width: 50px;
  }

  .crud_tbale.upcoming-webinar-list div[id*="cell-1"] > div,
  .crud_tbale.upcoming-webinar-list div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .upcoming-webinar-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 220px;
  }
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
      min-width: 150px;
      max-width: 150px;
  }
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 150px;
  } 
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
  } 
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.upcoming-webinar-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 70px;
    max-width: 70px;
  } 
`;
