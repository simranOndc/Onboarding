import React from "react";
import { Link, useLocation } from "react-router-dom";
import BreadcrumArrow from "../icons/BreadcrumArrow";
import HomeIcon from "../icons/HomeIcon";
import { routes } from "./routes";

const Breadcrum = () => {
  // Get current location
  const location = useLocation();
  // Split the pathname and filter out empty strings
  const pathnames = location.pathname.split("/").filter((x) => x);

  // Function to build breadcrumb paths
  const buildBreadcrumbPaths = () => {
    let breadcrumbPath = "";
    return pathnames.map((path, index) => {
      breadcrumbPath += `/${path}`;
      const route = routes.find((r) => r.path === breadcrumbPath);
      if (!route) return null;
      const isLast = index === pathnames.length - 1;
      return (
        <span key={route.path} className="font-bold text-sm text-colorDarkGrey">
          {isLast ? (
            <strong>{route.name}</strong>
          ) : (
            <Link className="mr-4p" to={route.path}>
              {route.name === "Home" ? (
                <HomeIcon width="16" height="16" />
              ) : (
                route.name
              )}
            </Link>
          )}
          {isLast ? (
            ""
          ) : (
            <span className="mr-4p">
              <BreadcrumArrow />
            </span>
          )}
        </span>
      );
    });
  };

  return (
    <div className="mb-20p flex items-center">{buildBreadcrumbPaths()}</div>
  );
};

export default Breadcrum;
