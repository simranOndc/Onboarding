import styled from "styled-components";

export const AdminHomeBox = styled.div`
  .actionCenterMenu {
    list-style: none;
    margin: 0;
    padding: 0;
    width: 100%;
    li {
      border-top: 1px solid #f0f0f0;
      margin-top: 5px;
      &:first-child {
        margin-top: 0;
        border-top: none;
      }
      a {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding: 12px;
        font-size: 1rem;
        font-weight: bold;
        color: #838383;
      }
      ul {
        display: none;
      }
      li {
        margin-left: 16px;
        margin-right: 30px;
        &:first-child {
          border-top: none;
        }
        a {
          font-size: 0.875rem;
          padding: 9px 12px;
        }
      }
      &.submenu-open {
        ul {
          display: block;
        }
    }
  }
`;
