import styled from "styled-components";

export const AnnouncementListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 150 + "px"};
  width: 140px;
`;

export const AnnouncementList = styled.div`
  .crud_tbale.announcement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.announcement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    position: sticky;
    background-color: #fff;
    left: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 45px;
    max-width: 45px;
  }
  .crud_tbale.announcement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.announcement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 250px;
  }
  .crud_tbale.announcement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.announcement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
    max-width: 150px;
    width: 150px;
  }
  .crud_tbale.announcement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.announcement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 150px;
    width: 150px;
  }
  .crud_tbale.announcement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.announcement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
    width: 150px;
  }
  .crud_tbale.announcement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.announcement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    max-width: 150px;
    width: 150px;
  }
  .crud_tbale.announcement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.announcement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    position: sticky;
    background-color: #fff;
    right: 0px;
    text-align: center;
    z-index: 1;
    justify-content: center;
    align-items: center;
    margin: 0;
    min-width: 45px;
    max-width: 45px;
  }
  .crud_tbale.announcement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.announcement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7) {
    background-color: #f9f9f9;
  }
`;
