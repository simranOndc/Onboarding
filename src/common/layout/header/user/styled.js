import styled from "styled-components";

export const HeaderBox = styled.header`
  &.ondc-header {
    position: fixed;
    z-index: 12;
    left: 0;
    right: 0;
    top: 0;
    bottom: auto;
  }
  .ondc-header__top {
    box-shadow: 0 0 10px rgba(0, 0, 0, 0.06);
    @media (min-width: 1024px) {
      box-shadow: none;
    }
  }
  .openedNavBar.ondc-header__nav {
    transform: translateX(0%);
  }
  .ondc-header__nav {
    width: 80%;
    max-width: 320px;
    height: 100vh;
    height: 100dvh;
    height: 100svh;
    position: fixed;
    left: auto;
    top: 0;
    bottom: 0;
    right: 0;
    transition: transform 0.4s;
    transform: translateX(110%);
    z-index: 999;
    @media (min-width: 1024px) {
      width: 100%;
      max-width: initial !important;
      height: initial;
      position: initial;
      transform: initial !important;
      transition: initial !important;
      z-index: initial;
    }
    &.open {
      transform: translateX(0);
    }
    .ondc-nav__close {
      cursor: pointer;
      position: absolute;
      top: 15px;
      left: auto;
      right: 15px;
      width: 20px;
      height: 20px;
      @media (min-width: 1024px) {
        display: none;
      }
      &:after,
      &:before {
        content: "";
        margin-top: 9px;
        display: block;
        position: absolute;
        width: 20px;
        height: 1px;
        background-color: #fff;
      }
      &:after {
        transform: rotate(45deg);
      }
      &:before {
        transform: rotate(-45deg);
      }
    }
    nav {
      padding-top: 3rem;
      padding-bottom: 1rem;
      height: calc(100vh - 1rem);
      height: calc(100dvh - 1rem);
      height: calc(100svh - 1rem);
      overflow: hidden;
      overflow-y: auto;
      -webkit-overflow-scrolling: touch;
      @media (min-width: 1024px) {
        padding-top: 0;
        padding-bottom: 0;
        height: initial;
        overflow: initial;
      }
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
      width: 100%;

      @media (min-width: 1024px) {
        width: initial;
      }
      &.nav-main {
        height: calc(100vh - 5rem);
        height: calc(100dvh - 5rem);
        height: calc(100svh - 5rem);
        overflow: hidden;
        overflow-y: auto;
        -webkit-overflow-scrolling: touch;
        @media (min-width: 1024px) {
          height: initial;
          overflow: initial;
        }
      }
      a,
      .link {
        padding: 6px 12px;
        font-size: 0.875rem;
        line-height: 1.5rem;
        font-weight: 700;
        position: relative;
        display: block;
        color: #fff;
        transition: all 0.4s;
        @media (min-width: 1024px) {
          padding: 6px 10px;
        }
        @media (min-width: 1100px) {
          padding: 6px 12px;
        }

        &.active {
          background-color: #1c75bc;
        }
        &:hover {
          @media (min-width: 1024px) {
            background-color: #1c75bc;
          }
        }
      }
      li {
        margin-left: 0px;
        position: relative;
        &:first-child {
          margin-left: 0;
        }
        @media (min-width: 1024px) {
          margin-left: 10px;
        }
        @media (min-width: 1100px) {
          margin-left: 20px;
        }
        @media (min-width: 1250px) {
          margin-left: 35px;
        }
        &.has-submenu {
          > a,
          .link {
            display: flex;
            align-items: center;
            &:after {
              margin-left: 6px;
              margin-top: -1px;
              content: "";
              display: inline-flex;
              width: 6px;
              height: 6px;
              border-left: 1.5px solid #fff;
              border-bottom: 1.5px solid #fff;
              transform: rotate(-45deg);
            }
          }
        }

        &:hover {
          @media (min-width: 1024px) {
            ul {
              opacity: 1;
              visibility: visible;
            }
          }
        }
        &.submenu-open {
          ul {
            display: block;
          }
        }

        ul {
          margin-bottom: 1rem;
          transition: all 0.2s;
          display: none;
          @media (min-width: 1024px) {
            margin-bottom: 0;
            display: block;
            padding: 12px;
            border-radius: 12px;
            border: 1px solid rgba(231, 231, 240, 1);
            position: absolute;
            top: 100%;
            left: 0;
            background-color: #ffffff;
            width: 230px;
            z-index: 5;
            opacity: 0;
            visibility: hidden;
            box-shadow: 0px 2px 10px 0px rgba(56, 56, 56, 0.08);
          }
          @media (min-width: 1250px) {
            width: 260px;
          }

          li {
            margin-left: 0;
            margin-bottom: 4px;
            &:last-child {
              margin-bottom: 0;
            }
          }
          a,
          .link {
            padding: 6px 10px;
            display: block;
            font-weight: 400;
            color: #ffffff;
            &.active {
              background-color: rgba(28, 117, 188, 0.3);
            }
            @media (min-width: 1024px) {
              color: #333333;
              border-radius: 12px;
              padding: 10px;
              &:hover,
              &.active {
                background-color: rgba(0, 174, 239, 0.06);
              }
            }
          }
        }
      }
    }
  }

  &.admin-header {
    box-shadow: -3px 4px 18px 0 rgba(0, 0, 0, 0.08);
    .header-container {
      max-width: 100%;
      @media (min-width: 1280px) {
        padding-left: 60px;
        padding-right: 60px;
      }
    }
    .ondc-header__right {
      width: auto;
    }
    .ondc-header__icon {
      margin-right: 1rem;
      @media (min-width: 768px) {
        margin-right: 0px;
      }
    }
    .ondc-header-logo-v2 {
      margin-left: 40px;
      transition: margin 0.2s;
      @media (min-width: 1024px) {
        margin-left: 0px;
      }
    }
  }
`;
