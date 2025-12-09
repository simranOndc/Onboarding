import { useContext, useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { NavLink, useLocation } from "react-router-dom";
import CommonPopup from "../../../../common/popup";
import { getCookie } from "../../../CookieUtil";
import { headerJSON } from "./constant";
import { PermissionContext } from "../../../../context/roleAccessPermissions/accessContext";

const HeaderNav = (props) => {
  // State variables for managing header data and show info popup
  const showOnlyIssueResolutionHub =
    useContext(PermissionContext)?.meData?.showOnlyIssueResolutionHub;

  const [headerData, setHeaderData] = useState(headerJSON);
  const [showInfo, setShowInfo] = useState(false);
  const [subname, setSubname] = useState("");
  const location = useLocation();
  const userData = useSelector((state) => state?.userDetails?.user) || {};
  const ticket_URL = process.env.REACT_APP_TICKET_BASE_URL;

  useEffect(() => {
    if (showOnlyIssueResolutionHub) {
      setHeaderData([
        {
          name: "Issue Resolution Hub",
          selected: true,
          route: "/issues",
        },
      ]);
    } else {
      setHeaderData(headerJSON);
    }
  }, [showOnlyIssueResolutionHub]);

  useEffect(() => {
    // Update selected tab based on current location
    const _header = JSON.parse(JSON.stringify(headerData));
    setHeaderData(
      _header.map((data) => {
        if (!data.subMenu) return data;
        const selectedRoutePresent = data.subMenu.find(
          (d) => d.route === location.pathname
        );
        if (selectedRoutePresent) {
          return { ...data, selected: true };
        } else {
          return { ...data, selected: false };
        }
      })
    );
    handleCloseMenu(); // Close menu on location change
  }, [location.pathname]);

  // Effect to update header data based on user data
  useEffect(() => {
    const _header = JSON.parse(JSON.stringify(headerData));
    setHeaderData(
      _header.map((data) => {
        if (!data.subMenu) return data;
        return {
          ...data,
          subMenu: data.subMenu.map((sub) => {
            return {
              ...sub,
              route:
                sub.name === "My Tickets"
                  ? `${ticket_URL}/en/customer/login?token=${getCookie(
                      "uv_desk_token"
                    )}`
                  : sub.name === "My Assigned Tickets"
                  ? `${ticket_URL}/en/member/login?token=${getCookie(
                      "uv_desk_token"
                    )}`
                  : sub.route,
            };
          }),
        };
      })
    );
  }, [getCookie("uv_desk_token")]);

  // Function to close menu
  const handleCloseMenu = () => {
    document
      .querySelector(".ondc-header__nav")
      .classList.remove("openedNavBar");
    document.body.classList.remove("overflow-hidden");
    props.setChildToParentValue(false);
  };

  // Function to open submenu
  const openSubMenu = (selectedIndex) => {
    const _header = JSON.parse(JSON.stringify(headerData));
    setHeaderData(
      _header.map((data, index) => {
        if (index === selectedIndex) {
          return { ...data, menuOpen: !data.menuOpen };
        } else {
          return { ...data, menuOpen: false };
        }
      })
    );
  };

  return (
    <div className="bg-bgDarkBlue ondc-header__nav">
      <span className="ondc-nav__close" onClick={handleCloseMenu}></span>
      <nav className="container">
        <ul className="nav-main lg:flex lg:flex-wrap lg:flex-row lg:items-center">
          {headerData?.map((data, index) => {
            return !data.subMenu ? (
              <li key={`subMenu-${index}`}>
                <NavLink
                  // target="_top"
                  to={data.route}
                  end
                  className={({ isActive }) => (isActive ? "active" : "")}
                >
                  {data.name}
                </NavLink>
              </li>
            ) : (
              <li
                key={`menu-${index}`}
                className={`has-submenu ${data.menuOpen ? "submenu-open" : ""}`}
                onClick={() => openSubMenu(index)}
              >
                <span
                  className={`link cursor-pointer ${
                    data.selected ? "active" : ""
                  }`}
                >
                  {data.name}
                </span>
                {data.name === "Search on Network" &&
                !userData?.show_infohub_tab ? (
                  <>
                    {data.subMenu && (
                      <ul className="submenu">
                        {data.subMenu.map((sub, i) => {
                          return (
                            <>
                              {sub?.name === "Sellers who want to join" &&
                              !userData?.isMerchantParticipant ? (
                                <></>
                              ) : (
                                <li key={`child-sub-${i}`}>
                                  <span
                                    onClick={() => {
                                      setShowInfo(!showInfo);
                                      setSubname(sub.name);
                                    }}
                                    className={"link cursor-pointer"}
                                  >
                                    {sub.name}
                                  </span>
                                </li>
                              )}
                            </>
                          );
                        })}
                      </ul>
                    )}
                  </>
                ) : (
                  <>
                    {data.subMenu ? (
                      <ul className="submenu">
                        {data.subMenu.map((sub, i) => {
                          return (
                            <>
                              {sub?.name === "Sellers who want to join" &&
                              !userData?.isMerchantParticipant ? (
                                <></>
                              ) : (
                                <li key={`child-sub-${i}`}>
                                  {sub?.name === "Sellers who want to join" &&
                                  !userData?.show_infohub_tab_seller ? (
                                    <span
                                      onClick={() => {
                                        setShowInfo(!showInfo);
                                        setSubname(sub.name);
                                      }}
                                      className={"link cursor-pointer"}
                                    >
                                      {sub.name}
                                    </span>
                                  ) : (
                                    <NavLink
                                      target={sub?.target}
                                      to={sub.route}
                                      className={({ isActive }) =>
                                        isActive ? "active" : ""
                                      }
                                    >
                                      {sub.name}
                                    </NavLink>
                                  )}
                                </li>
                              )}
                            </>
                          );
                        })}
                      </ul>
                    ) : (
                      ""
                    )}
                  </>
                )}
              </li>
            );
          })}
        </ul>
      </nav>
      {showInfo && (
        <CommonPopup
          setShowInfo={() => setShowInfo(!setShowInfo)}
          title="Alert"
          description={`This tab is accessible only when your Network Status is either ${
            subname == "Sellers who want to join"
              ? ""
              : "‘Integration in Progress ,’"
          } ‘Advanced Stage of Integration’ or ‘Live’. You can check your network status from Profile >> Manage Profile section.`}
          btnOne="Close"
          submitBtn={true}
        />
      )}
    </div>
  );
};

export default HeaderNav;
