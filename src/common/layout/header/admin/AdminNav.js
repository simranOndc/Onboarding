import { useEffect, useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { apiCallPost } from "../../../../utils/api";
import { URLS } from "../../../../utils/endpoints";
import HumbergerAdmin from "../../../icons/HumbergerAdmin";
import MenuIcon from "../../../icons/MenuIcon";
import AnnouchmentGreyIcon from "../../../icons/adminMenuIcon/AnnouchmentGreyIcon";
import ConfigurationIcon from "../../../icons/adminMenuIcon/ConfigurationIcon";
import FileIcon from "../../../icons/adminMenuIcon/FileIcon";
import FileWithTickIcon from "../../../icons/adminMenuIcon/FileWithTickIcon";
import HomeIcon from "../../../icons/adminMenuIcon/HomeIcon";
import ManageUserIcon from "../../../icons/adminMenuIcon/ManageUserIcon";
import MessageIcon from "../../../icons/adminMenuIcon/MessageIcon";
import ProfileOutline from "../../../icons/adminMenuIcon/ProfileOutline";
import ResourcesIcon from "../../../icons/adminMenuIcon/ResourcesIcon";
import SettingIcon from "../../../icons/adminMenuIcon/SettingIcon";
import WebinarIcon from "../../../icons/adminMenuIcon/WebinarIcon";
import { AdminNavBox } from "./styled";

const AdminNav = () => {
  // State variables for managing sidebar data and API fetch status
  const [headerData, setHeaderData] = useState([]);
  const [apiFetchStatus, setApiFetchStatus] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [adminShowMenu, setAdminShowMenu] = useState(false);

  const location = useLocation(); // Hook for getting current location

  // Fetch sidebar data on component mount
  useEffect(() => {
    fetchSidebar();
  }, []);

  // Function to get icon based on sidebar name
  const getIcon = (name) => {
    if (name === "Home") {
      return <HomeIcon />;
    } else if (name === "My Profile") {
      return <ProfileOutline />;
    } else if (name === "Manage User") {
      return <ManageUserIcon />;
    } else if (name === "Manage Configuration") {
      return <ConfigurationIcon />;
    } else if (
      name === "Manage Plan-Set" ||
      name === "Manage Plan Set" ||
      name === "InfoHub" ||
      name === "Operational Excellence"
    ) {
      return <FileIcon />;
    } else if (
      name === "Manage Requirement Requests" ||
      name === "Verify Requirements" ||
      name === "Compliance"
    ) {
      return <FileWithTickIcon />;
    } else if (name === "Manage Integrations") {
      return <SettingIcon />;
    } else if (name === "Manage Webinar") {
      return <WebinarIcon />;
    } else if (name === "Manage Announcements") {
      return <AnnouchmentGreyIcon />;
    } else if (name === "Manage Resources") {
      return <ResourcesIcon />;
    } else if (name === "Messages") {
      return <MessageIcon />;
    } else if (name === "Others") {
      return <MenuIcon color="#838383" />;
    } else if (name === "Issue Resolution Hub") {
      return <MenuIcon color="#838383" />;
    } else {
      return <MenuIcon color="#838383" />;
    }
  };

  // Function to fetch sidebar data
  const fetchSidebar = async () => {
    const payload = {};
    const res = await apiCallPost(URLS.ADMIN_SIDEBAR, payload, true);
    if (res?.status === 200 && res?.data?.data) {
      const arr = res?.data?.data;
      const updatedSidebar = arr.map((data) => {
        return {
          name: data?.label || data?.lable,
          selected: false,
          menuOpen: false,
          route: data?.route || "",
          icon: getIcon(data.label || data?.lable),
          subMenu: data?.subMenu,
        };
      });
      setHeaderData(updatedSidebar); // Update sidebar data
      setApiFetchStatus(true); // Update API fetch status
    }
  };

  useEffect(() => {
    // Function to update sidebar data based on current location
    const _header = headerData;
    if (!_header.length) return;
    const updatedHeader = _header.map((data) => {
      if (!data.subMenu) return data;
      const selectedRoutePresent = data.subMenu.find(
        (d) => d.route === location.pathname
      );
      if (selectedRoutePresent) {
        return { ...data, selected: true, menuOpen: true };
      } else {
        return { ...data, selected: false };
      }
    });
    setHeaderData(updatedHeader); // Update sidebar data
    setAdminShowMenu(false); // Close nav on Route change
  }, [location.pathname, apiFetchStatus]);

  // Function to open submenu
  const openSubMenu = (selectedIndex) => {
    const _header = headerData;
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

  // Function to handle admin humberger click
  const handelAdminHumberger = () => {
    setAdminShowMenu(!adminShowMenu);
    if (!adminShowMenu && window.innerWidth >= 1024) {
      document.body.classList.add("hide-leftmenu");
    } else {
      document.body.classList.remove("hide-leftmenu");
    }
  };

  // Function to handle window resize
  const handleResize = () => {
    if (window.innerWidth < 1024) {
      setIsMobile(true);
      if (isMobile) {
        document.body.classList.remove("hide-leftmenu");
      } else {
        document.body.classList.remove("hide-leftmenu");
        setAdminShowMenu(false);
      }
    }
  };

  // Effect to handle window resize
  useEffect(() => {
    handleResize();
    window.addEventListener("resize", handleResize);
  }, []);

  return (
    <>
      <span
        className={` ${
          adminShowMenu ? "collapse-menu" : ""
        } adminHumberger cursor-pointer`}
        onClick={handelAdminHumberger}
      >
        <HumbergerAdmin />
      </span>
      <AdminNavBox className={` ${adminShowMenu ? "open" : ""} admin-nav`}>
        <nav className="custom-scroll">
          <ul className="">
            {headerData?.map((data, index) => {
              return !data.subMenu ? (
                <li key={`subMenu-${index}`}>
                  <NavLink
                    // target="_top"
                    to={data.route}
                    end
                    className={({ isActive }) => (isActive ? "active" : "")}
                  >
                    <span className="shrink-0">{data.icon}</span>
                    {data.name}
                  </NavLink>
                </li>
              ) : (
                <li
                  key={`menu-${index}`}
                  className={`has-submenu ${
                    data.menuOpen ? "submenu-open" : ""
                  }`}
                >
                  <a
                    href="javascript:void(0)"
                    className={data.selected ? "active" : ""}
                    onClick={() => openSubMenu(index)}
                  >
                    <span className="shrink-0">{data.icon}</span>
                    {data.name}
                  </a>
                  {data.subMenu ? (
                    <ul className="submenu">
                      {data.subMenu.map((sub, i) => {
                        return (
                          <li key={`child-sub-${i}`}>
                            <NavLink
                              // target="_top"
                              to={sub.route}
                              className={({ isActive }) =>
                                isActive ? "active" : ""
                              }
                            >
                              {sub.name}
                            </NavLink>
                          </li>
                        );
                      })}
                    </ul>
                  ) : (
                    ""
                  )}
                </li>
              );
            })}
          </ul>
        </nav>
      </AdminNavBox>
    </>
  );
};

export default AdminNav;
