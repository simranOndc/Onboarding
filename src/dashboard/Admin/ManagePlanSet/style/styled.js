import styled from "styled-components";

export const PlanTableListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 150 + "px"};
  width: 220px;
`;

export const PlanTableReqListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 100 + "px"};
  width: 220px;
`;

/*  Manage Requirement */
export const RequirementList = styled.div`
  .crud_tbale.requirement-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 80px;
    max-width: 90px;
  }
  .crud_tbale.requirement-list
    div[class*="rdt_TableHeadRow"]
    .rdt_TableCol_Sortable
    > div {
    overflow: initial;
    white-space: initial;
    text-overflow: initial;
  }

  .crud_tbale.requirement-list .rdt_TableBody div[data-column-id="1"] {
    min-width: 80px;
    max-width: 90px;
  }

  .crud_tbale.requirement-list .rdt_TableBody div[data-column-id="1"] > div {
    display: block;
    width: 100%;
  }
  .requirement-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }

  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 160px;
  }

  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 100px;
    max-width: 120px;
  }

  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 85px;
    max-width: 100px;
  }

  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 120px;
    max-width: 160px;
  }
  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 100px;
    max-width: 120px;
  }
  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 100px;
    max-width: 120px;
  }

  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(9),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(9) {
    min-width: 100px;
    max-width: 130px;
  }

  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(10),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(10),
  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(12),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(12) {
    min-width: 100px;
    max-width: 100px;
  }
  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(11),
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(11) {
    min-width: 100px;
    max-width: 120px;
  }
  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 55px;
    max-width: 55px !important;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;

/* manage planset */
export const PlanTableList = styled.div`
  .crud_tbale.plan-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 80px;
    max-width: 90px;
  }

  .crud_tbale.plan-list .rdt_TableBody div[data-column-id="1"] {
    min-width: 80px;
    max-width: 90px;
  }

  .crud_tbale.plan-list .rdt_TableBody div[data-column-id="1"] > div {
    display: block;
    width: 100%;
  }
  .plan-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.plan-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.plan-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
  }
  .crud_tbale.plan-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.plan-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 120px;
    max-width: 150px;
  }
  .crud_tbale.plan-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.plan-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 100px;
    max-width: 120px;
  }
  .crud_tbale.plan-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.plan-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 90px;
    max-width: 120px;
  }
  .crud_tbale.plan-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.plan-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 90px;
    max-width: 120px;
  }
  .crud_tbale.plan-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.plan-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 100px;
    max-width: 120px;
  }
  .crud_tbale.plan-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.plan-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 90px;
    max-width: 110px;
  }
  .crud_tbale.plan-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.plan-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 55px;
    max-width: 55px !important;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.plan-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.plan-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;

/* manage planset | Manage Requirement */
export const MappedReqList = styled.div`
  .crud_tbale.mapped-req-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    text-align: center;
    margin: 0 !important;
    min-width: 45px;
    z-index: 1;
    max-width: 45px;
  }
  .crud_tbale.mapped-req-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.mapped-req-list div[id*="cell-1"] {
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

  .crud_tbale.mapped-req-list div[id*="cell-1"] > div {
    display: block;
    width: 100%;
    text-align: center;
  }
  .mapped-req-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.mapped-req-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.mapped-req-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 200px;
  }
  .crud_tbale.mapped-req-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.mapped-req-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 85px;
    max-width: 85px;
    justify-content: center;
  }
  .crud_tbale.mapped-req-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.mapped-req-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
    max-width: 170px;
  }
  .crud_tbale.mapped-req-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.mapped-req-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 80px;
    max-width: 100px;
  }
  .crud_tbale.mapped-req-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.mapped-req-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 80px;
    max-width: 120px;
  }
  .crud_tbale.mapped-req-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.mapped-req-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 60px;
    max-width: 80px;
  }
`;

/* manage planset | Planset Config */
export const MapRequirementList = styled.div`
  .crud_tbale.mapRequirement-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 36px;
    max-width: 36px;
  }
  .crud_tbale.mapRequirement-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.mapRequirement-list div[id*="cell-1"] {
    min-width: 36px;
    max-width: 36px;
  }

  .crud_tbale.mapRequirement-list div[id*="cell-1"] > div,
  .crud_tbale.mapRequirement-list div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .mapRequirement-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.mapRequirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.mapRequirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 40px;
    max-width: 45px;
  }
  .crud_tbale.mapRequirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.mapRequirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.mapRequirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.mapRequirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 80px;
    max-width: 100px;
  }
  .crud_tbale.mapRequirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.mapRequirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 80px;
    max-width: 100px;
  }
`;

/* Planset Config */
export const ConfigurationList = styled.div`
  .crud_tbale.configuration-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 80px;
    max-width: 90px;
  }
  .crud_tbale.configuration-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    align-items: center;
  }

  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[data-column-id="1"] {
    align-items: center;
    min-width: 80px;
    max-width: 90px;
    line-height: 20px;
  }
  .configuration-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 80px;
    max-width: 80px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 130px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 130px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 90px;
    max-width: 120px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 90px;
    max-width: 120px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 90px;
    max-width: 120px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 100px;
    max-width: 130px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(9),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(9) {
    min-width: 80px;
    max-width: 100px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(10),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(10) {
    min-width: 80px;
    max-width: 100px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(11),
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(11) {
    min-width: 70px;
    max-width: 90px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 50px;
    max-width: 50px !important;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
    line-height: 40px;
  }
  .crud_tbale.configuration-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.configuration-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;

export const EditPlanSetList = styled.div`
  .crud_tbale.edit-plset-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 70px;
    max-width: 80px;
  }

  .crud_tbale.edit-plset-list div[id*="cell-1"] {
    min-width: 70px;
    max-width: 80px;
  }

  .crud_tbale.edit-plset-list div[id*="cell-1"] > div,
  .crud_tbale.edit-plset-list div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .edit-plset-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.edit-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.edit-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 200px;
  }
  .crud_tbale.edit-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.edit-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 140px;
    max-width: 170px;
  }
  .crud_tbale.edit-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.edit-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 100px;
    max-width: 150px;
  }
  .crud_tbale.edit-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.edit-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 120px;
    max-width: 160px;
  }
  .crud_tbale.edit-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.edit-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 80px;
    max-width: 120px;
  }
  .crud_tbale.edit-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.edit-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 60px;
    max-width: 60px;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.edit-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.edit-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;

export const ViewPlanSetList = styled.div`
  .crud_tbale.view-plset-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    text-align: center;
    margin: 0;
    min-width: 45px;
    z-index: 1;
    max-width: 45px;
  }
  .crud_tbale.view-plset-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.view-plset-list div[id*="cell-1"] {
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

  .crud_tbale.view-plset-list div[id*="cell-1"] > div,
  .crud_tbale.view-plset-list div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .view-plset-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.view-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.view-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 100px;
  }
  .crud_tbale.view-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.view-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 120px;
  }
  .crud_tbale.view-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.view-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
  }
  .crud_tbale.view-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.view-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 120px;
  }
  .crud_tbale.view-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.view-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 100px;
  }
  .crud_tbale.view-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.view-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 100px;
  }
  .crud_tbale.view-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.view-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 80px;
    max-width: 100px;
  }

  .crud_tbale.view-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.view-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 55px;
    max-width: 55px !important;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.view-plset-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.view-plset-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;
export const ConfigMappedList = styled.div`
  .crud_tbale.config-mapped-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    position: sticky;
    background-color: #f9f9f9;
    left: 0px;
    text-align: center;
    margin: 0;
    min-width: 45px;
    z-index: 1;
    max-width: 45px;
  }
  .crud_tbale.config-mapped-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.config-mapped-list div[id*="cell-1"] {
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

  .crud_tbale.config-mapped-list div[id*="cell-1"] > div,
  .crud_tbale.config-mapped-list div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .config-mapped-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 180px;
  }
  .crud_tbale.config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 90px;
    max-width: 110px;
  }
  .crud_tbale.config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 90px;
    max-width: 120px;
  }
  .crud_tbale.config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 90px;
    max-width: 110px;
  }
  .crud_tbale.config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 80px;
    max-width: 90px;
  }
  .crud_tbale.config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(7),
  .crud_tbale.config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(7) {
    min-width: 180px;
  }
  .crud_tbale.config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(8),
  .crud_tbale.config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(8) {
    min-width: 80px;
    max-width: 130px;
  }

  .crud_tbale.config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 55px;
    max-width: 55px !important;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }

  /* planset-config-mapped-list table */

  .crud_tbale.planset-config-mapped-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 90px;
    max-width: 140px;
  }

  .crud_tbale.planset-config-mapped-list div[id*="cell-1"] {
    min-width: 90px;
    max-width: 140px;
  }

  .crud_tbale.planset-config-mapped-list div[id*="cell-1"] > div,
  .crud_tbale.planset-config-mapped-list div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .planset-config-mapped-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 200px;
  }
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 90px;
    max-width: 110px;
  }
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 200px;
  }
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 90px;
    max-width: 110px;
  }
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 55px;
    max-width: 55px !important;
    position: sticky;
    right: 0px;
    text-align: center;
    z-index: 1;
    margin: 0;
    justify-content: center;
    align-items: center;
  }
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child {
    background-color: #f9f9f9;
  }
  .crud_tbale.planset-config-mapped-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    background-color: #fff;
  }
`;

/* manage planset | Planset Config */
export const LinkRequirementList = styled.div`
  .crud_tbale.link-requirement-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    min-width: 36px;
    max-width: 36px;
  }
  .crud_tbale.link-requirement-list
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: center;
    align-items: center;
  }

  .crud_tbale.link-requirement-list div[id*="cell-1"] {
    min-width: 36px;
    max-width: 36px;
  }

  .crud_tbale.link-requirement-list div[id*="cell-1"] > div,
  .crud_tbale.link-requirement-list div[id*="cell-11"] > div {
    display: block;
    width: 100%;
  }
  .link-requirement-list.overflow-hidden > div:first-child {
    overflow-x: hidden;
  }
  .crud_tbale.link-requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.link-requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 40px;
    max-width: 45px;
  }
  .crud_tbale.link-requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.link-requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.link-requirement-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.link-requirement-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 80px;
    max-width: 100px;
  }
`;
