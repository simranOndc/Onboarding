import styled from "styled-components";

export const ProfileBox = styled.div`
  .accordianTitle {
    h2 {
      width: 100%;
    }
  }
  .roleSpecific {
    button {
      h2 + svg {
        color: #00aeef;
        width: 24px;
        height: 24px;
        &.rotate-180 {
          transform: rotate(-180deg);
        }
      }
    }
  }
  .upload-cin-section {
    .ondc-file-infotext {
      @media (min-width: 768px) {
        white-space: nowrap;
      }
    }
    .cinNo {
      margin-bottom: 0;
      min-height: 54px;
      @media (min-width: 768px) {
        min-height: 82px;
      }
    }
  }

  .radio-w-title {
    label {
      padding-left: 28px;
      display: inline-flex;
      cursor: pointer;
      font-size: inherit;
      line-height: 24px;
      font-weight: inherit;
      svg {
        position: absolute;
        left: 0;
        top: 0;
      }
      .radioboxOutline {
        display: block;
      }
      .radioboxFill {
        display: none;
      }
    }
    input {
      position: absolute;
      opacity: 0;
      cursor: pointer;
      height: 0;
      width: 0;
      &:checked + label {
        .radioboxOutline {
          display: none;
        }
        .radioboxFill {
          display: block;
        }
      }
    }
  }
  .Configuration.Details .tab-circle,
  .Network.Registry .tab-circle {
    display: none;
  }
`;

export const ConfigDetailTable = styled.div`
  .crud_tbale.config-detail-table
    div[class*="_TableHeadRow"]
    > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.config-detail-table
    div[class*="_TableBody"]
    > div[class*="_TableRow"]
    > div:nth-child(1) {
    display: none;
  }
  .crud_tbale.config-detail-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.config-detail-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 150px;
    max-width: 200px;
  }
  .crud_tbale.config-detail-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.config-detail-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
    max-width: 200px;
  }
  .crud_tbale.config-detail-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.config-detail-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 200px;
  }
  .crud_tbale.config-detail-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.config-detail-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 80px;
    max-width: 80px;
  }
  .crud_tbale.config-detail-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.config-detail-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.config-detail-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:last-child,
  .crud_tbale.config-detail-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:last-child {
    min-width: 150px;
    max-width: 200px;
    justify-content: center;
  }
`;

export const NRegTable = styled.div`
  .crud_tbale.nr-table-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.nr-table-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    min-width: 160px;
  }
  .crud_tbale.nr-table-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.nr-table-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 160px;
  }
  .crud_tbale.nr-table-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.nr-table-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 160px;
  }
  .crud_tbale.nr-table-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.nr-table-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 120px;
    max-width: 150px;
  }
  .crud_tbale.nr-table-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.nr-table-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 140px;
    max-width: 160px;
  }
  .crud_tbale.nr-table-list
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.nr-table-list
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 100px;
    max-width: 120px;
    justify-content: center;
  }
`;

export const ViewNRegTable = styled.div`
  .crud_tbale.view-nreg-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(1),
  .crud_tbale.view-nreg-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(1) {
    min-width: 170px;
  }
  .crud_tbale.view-nreg-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.view-nreg-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 120px;
    max-width: 150px;
  }
  .crud_tbale.view-nreg-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.view-nreg-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
  }
  .crud_tbale.view-nreg-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.view-nreg-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 100px;
    max-width: 140px;
  }
  .crud_tbale.view-nreg-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.view-nreg-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 100px;
    max-width: 140px;
  }
  .crud_tbale.view-nreg-table
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.view-nreg-table
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 100px;
    max-width: 140px;
  }
`;
