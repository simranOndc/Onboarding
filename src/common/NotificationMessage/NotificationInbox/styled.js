import styled from "styled-components";
export const NotificationListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 150 + "px"};
  width: 265px;
`;

/* manage planset */
export const NotificationList = styled.div`
  .crud_tbale.notification-list div[class*="_TableHead"] {
    display: none;
  }
  .crud_tbale.notification-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"],
  .crud_tbale.notification-list .rdt_TableBody div[data-column-id="1"] {
    min-width: 40px;
    max-width: 40px;
    justify-content: center;
  }
  .notification-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.notification-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.notification-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 250px;
  }
  .crud_tbale.notification-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.notification-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
    max-width: 150px;
  }

  .crud_tbale.notification-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.notification-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 55px;
    max-width: 55px;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.notification-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.notification-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }

  // hide-noti-list
  .crud_tbale.hide-noti-list div[class*="_TableHead"] {
    display: none;
  }
  .crud_tbale.hide-noti-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"],
  .crud_tbale.hide-noti-list .rdt_TableBody div[data-column-id="1"] {
    min-width: 200px;
  }
  .hide-noti-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.hide-noti-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.hide-noti-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 130px;
    max-width: 130px;
  }

  .crud_tbale.hide-noti-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.hide-noti-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 45px;
    max-width: 45px;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.hide-noti-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.hide-noti-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;
