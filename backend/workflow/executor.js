const { runAgent } = require("../services/agentClient");
const { planUi } = require("../ui_planner/planner");
const policy = require("../services/policies/policyService");

exports.handlePolicy = async (message) => {
  const text = JSON.stringify(policy.getPolicy("password_policy"));
  return planUi({ resultType: "text", text, data: {} });
};

exports.handleFlow = async (message, intent) => {
  let fields = [];
  let title = "";

  if (intent === "FLOW_TICKET") {
    title = "Raise Ticket";
    fields = [
      { name: "issue", label: "Issue", type: "textarea" },
      {
        name: "category",
        label: "Category",
        type: "select",
        options: ["Hardware", "Software", "Network", "Other"],
      },
      { name: "subCategory", label: "Sub Category", type: "text" },
      { name: "department", label: "Department", type: "text" },
    ];
  } else if (intent === "FLOW_PASSWORD") {
    title = "Change Password";
    fields = [
      { name: "username", label: "Username", type: "text" },
      { name: "oldPassword", label: "Old Password", type: "password" },
      { name: "newPassword", label: "New Password", type: "password" },
      { name: "confirmPassword", label: "Confirm Password", type: "password" },
    ];
  } else {
    title = "leave";
    fields = [
      { name: "startDate", label: "Start Date", type: "text" },
      { name: "endDate", label: "End Date", type: "text" },
      {
        name: "leaveType",
        label: "Leave Type",
        type: "select",
        options: ["Sick", "Vacation", "Personal"],
      },
      { name: "reason", label: "Reason", type: "textarea" },
      { name: "notify", label: "Notify", type: "text" },
    ];
  }
  return planUi({
    resultType: "form",
    data: {
      title,
      fields,
    },
  });

};

exports.handleData = async (message) => {
  return planUi({
    resultType: "text",
    text: "Fetching your data...",
    data: {},
  });
};

exports.handleAgent = async (message) => {
  const agentResp = await runAgent(message);

  const result = agentResp?.result || {
    resultType: "text",
    text: "Agent failed.",
  };
  return planUi(result);
};
