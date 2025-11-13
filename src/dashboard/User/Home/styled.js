import styled from "styled-components";

export const WebinarTableListPopup = styled.div`
  position: fixed;
  right: ${(_) => _.coorX + "px"};
  top: ${(_) =>
    window.outerHeight > _.coorY + 300 ? _.coorY + "px" : _.coorY - 200 + "px"};
  width: 140px;
`;

export const HomePageBox = styled.div`
  .crud_tbale.homepageTblList div[class*="_TableRow"] > div {
    padding: 15px 0;
    min-height: 72px;
  }

  .crud_tbale.homepageTblList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"] {
    text-align: left;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
  }
  .crud_tbale.homepageTblList
    div[class*="rdt_TableHeadRow"]
    > div[data-column-id="1"]
    > div {
    justify-content: flex-start;
    align-items: center;
  }

  .crud_tbale.homepageTblList div[id*="cell-1"] {
    text-align: left;
    justify-content: flex-start;
    align-items: center;
    margin: 0 10px;
    min-width: 40px;
    max-width: 40px;
  }
  .crud_tbale.homepageTblList div[id*="cell-1"] > div {
    display: block;
    width: 100%;
  }
  .crud_tbale.homepageTblList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2)
    div:first-child {
    white-space: normal;
  }
  .crud_tbale.homepageTblList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(2),
  .crud_tbale.homepageTblList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(2) {
    min-width: 250px;
  }
  .crud_tbale.homepageTblList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(3),
  .crud_tbale.homepageTblList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(3) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.homepageTblList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(4),
  .crud_tbale.homepageTblList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(4) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.homepageTblList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(5),
  .crud_tbale.homepageTblList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(5) {
    min-width: 150px;
    max-width: 150px;
  }
  .crud_tbale.homepageTblList
    div[class*="_TableHeadRow"]
    > div[class*="_TableCol"]:nth-child(6),
  .crud_tbale.homepageTblList
    div[class*="_TableBody"]
    div[class*="_TableCell"]:nth-child(6) {
    min-width: 70px;
    max-width: 70px;
  }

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
      }
    }
  }
`;

export const LeftNavBox = styled.div`
  background-color: #fff;
  display: flex;
  @media (min-width: 1024px) {
    transform: initial;
  }
  &.open {
    transform: translateX(0);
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
    & li.has-submenu {
      border-bottom: 1px solid #f0f0f0;
    }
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
        color: #838383;
      }
    }
    li {
      position: relative;
      margin: 2px 0;
      &.has-submenu {
        > a {
          padding-right: 30px;
          font-size: 16px;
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
        }
      }
      &.submenu-open {
        ul {
          display: block;
        }
        &.has-submenu {
          > a {
            &:after {
              transform: rotate(135deg);
              margin-top: -3px;
            }
          }
        }
      }

      ul {
        margin-bottom: 10px;
        transition: all 0.2s;
        display: none;

        li {
          margin: 0 0 0 16px;
        }
        a {
          padding: 6px 12px;
          display: block;
          color: #838383;
          background-color: transparent;
          &:hover,
          &.active {
            color: #838383;
            background-color: transparent;
          }
        }
      }
    }
  }
`;
