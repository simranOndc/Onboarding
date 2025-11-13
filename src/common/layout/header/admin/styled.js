import styled from "styled-components";

export const AdminNavBox = styled.div`
  position: fixed;
  left: 0;
  top: 62px;
  bottom: 0;
  right: auto;
  width: 260px;
  transition: transform 0.4s;
  transform: translateX(-280px);
  z-index: 10;
  padding: 40px 8px 20px;
  border-right: 1px solid #e7e7f0;
  background-color: #fff;
  display: flex;
  box-shadow: 0px 0px 8px 0px rgba(0, 0, 0, 0.1);
  &.open {
    transform: translateX(0);
  }
  @media (min-width: 1024px) {
    transform: initial;
    box-shadow: none;
  }
  nav {
    overflow: hidden;
    overflow-y: auto;
    flex: 1 1 auto;
  }
  ul {
    list-style: none;
    margin: 0;
    padding: 0;
    width: 100%;
    a {
      display: flex;
      align-items: center;
      padding: 12px;
      font-size: 0.875rem;
      line-height: 1.5rem;
      font-weight: 700;
      position: relative;
      color: #838383;
      transition: all 0.4s;
      svg {
        margin-right: 0.5rem;
      }

      &.active,
      &:hover {
        background-color: rgba(0, 174, 239, 0.1);
        color: #00aeef;
      }
    }
    li {
      position: relative;
      margin: 2px 0;
      &.has-submenu {
        > a {
          padding-right: 30px;
          &:after {
            content: "";
            display: inline-flex;
            width: 7px;
            height: 7px;
            border-left: 2px solid #838383;
            border-bottom: 2px solid #838383;
            transform: rotate(-45deg);
            position: absolute;
            right: 12px;
            top: 50%;
            margin-top: -5px;
          }
          &.active,
          &:hover {
            &:after {
              border-color: #00aeef;
            }
          }
        }
      }
      &.submenu-open {
        ul {
          display: block;
        }
        &.has-submenu {
          > a {
            background-color: rgba(0, 174, 239, 0.1);
            color: #00aeef;
            &:after {
              border-color: #00aeef;
              transform: rotate(135deg);
              margin-top: -3px;
            }
          }
        }
      }

      ul {
        transition: all 0.2s;
        background: rgba(0, 174, 239, 0.04);
        display: none;

        li {
          margin: 0 0 0 32px;
        }
        a {
          padding: 6px 12px;
          display: block;
          color: #838383;
          background-color: transparent;
          &:hover,
          &.active {
            color: #00aeef;
            background-color: transparent;
          }
        }
      }
    }
  }
`;
