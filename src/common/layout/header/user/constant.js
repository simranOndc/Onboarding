// const ticket_URL = process.env.REACT_APP_TICKET_BASE_URL;
export const headerJSON = [
  {
    name: "Home",
    route: "/home",
    selected: true,
  },
  {
    name: "Profile",
    selected: false,
    menuOpen: false,
    subMenu: [
      {
        name: "Manage Profile",
        route: "/profile",
      },
      {
        name: "Manage Users",
        route: "/manage-user",
      },
      {
        name: "Manage TSP",
        route: "/service-provider",
      },
      {
        name: "Manage NP Client",
        route: "/manage-npclient",
      },
    ],
  },
  {
    name: "Integrations",
    selected: true,
    route: "/integration-create-plan",
  },
  // {
  //   name: "Compliances",
  //   selected: false,
  //   menuOpen: false,
  //   subMenu: [
  //     {
  //       name: "Compliance Dashboard",
  //       route: "/manage-compliances",
  //     },
  //   ],
  // },
  {
    name: "Operational Excellence",
    selected: false,
    menuOpen: false,
    subMenu: [
      {
        name: "Dashboard",
        route: "/ops-exce-dashboard",
      },
      // {
      //   name: "Manage Offers",
      //   route: "/manage-offer",
      // },
      {
        name: "Operational Activity",
        route: "/operational-activity",
      },
      {
        name: "Compliance Dashboard",
        route: "/manage-compliances",
      },
    ],
  },
  {
    name: "Search on Network",
    selected: false,
    menuOpen: false,
    subMenu: [
      {
        name: "ONDC Participants",
        route: "/ondc-participant-details",
      },
      {
        name: "Declarations and KYC",
        route: "/declarations",
      },
      // {
      //   name: "Offers",
      //   route: "/offers",
      // },
      {
        name: "Sellers who want to join",
        route: "/merchants-paticipants",
      },
    ],
  },
  // {
  //   name: "Tickets",
  //   selected: false,
  //   menuOpen: false,
  //   subMenu: [
  //     {
  //       name: "Create Ticket",
  //       route: "/create-ticket",
  //     },
  //     {
  //       name: "My Tickets",
  //       route: `${ticket_URL}/en/customer/login?token=${getCookie(
  //         "uv_desk_token"
  //       )}`,
  //       target: "_blank",
  //     },
  //     {
  //       name: "My Assigned Tickets",
  //       route: `${ticket_URL}/en/member/login?token=${getCookie(
  //         "uv_desk_token"
  //       )}`,
  //       target: "_blank",
  //     },
  //   ],
  // },
  {
    name: "Issue Resolution Hub",
    selected: true,
    route: "/issues",
  },
];

export const unsavedChangesRoutes = ["/admin/issue-form", "/view-issues"];
