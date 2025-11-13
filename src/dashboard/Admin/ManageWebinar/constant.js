export const initialWebinar = {
  title: "",
  description: "",
  type: "",
  host_admin_user_id: "",
  max_allowed_participants: "",
  mode_of_webinar: "",
  status: "",
  start_date: null,
  duration: "",
  start_time: null,
  end_time: null,
  never_expire: false,
  frequency: "",
  venue_link: "",
  days: [],
};
export const days = [
  {
    label: "M",
    value: 1,
    checked: true,
  },
  {
    label: "T",
    value: 2,
    checked: false,
  },
  {
    label: "W",
    value: 3,
    checked: false,
  },
  {
    label: "Th",
    value: 4,
    checked: false,
  },
  {
    label: "F",
    value: 5,
    checked: false,
  },
  {
    label: "S",
    value: 6,
    checked: false,
  },
  {
    label: "Su",
    value: 0,
    checked: false,
  },
];
export const filterPassedTime = (time) => {
  const currentDate = new Date();
  const selectedDate = new Date(time);

  return currentDate.getTime() < selectedDate.getTime();
};

export const customizedDuration = (val = "54 year") => {
  let _duration =
    val === "an hour"
      ? "1 hour"
      : val === "a day"
      ? "24 hours"
      : val === "a few seconds"
      ? ""
      : val?.split(" ")[1] === "year"
      ? ""
      : val;
  return _duration;
};
