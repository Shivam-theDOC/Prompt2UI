const { planUi } = require("../../ui_planner/planner");
const policy = require("../../services/policies/policyService");
const executor = require("../executor");
const e = require("express");

exports.handleStep =async (session, input) => {
  switch (session.step) {
    case "START":
      session.step = "SHOW_FORM";
      return {
        session,
        response: planUi([
          {
            resultType: "text",
            text: JSON.stringify(policy.getPolicy("password_policy")),
          },
          {
            resultType: "text",
            text: "Still need help?",
            actions: [
              {
                label: "Yes",
                actionType: "FLOW_NEXT",
                payload: "HELP",
              },
            ],
          },
        ]),
      };
    case "SHOW_FORM":

      session.step = "DONE"

      const executorResponse = await executor.handleFlow(input, "FLOW_PASSWORD");

      console.log("Executor response:", executorResponse);

      return {
        session,
        response: executorResponse,
      };

    default:
      return {
        session,
        response: planUi([
          {
            type: "TEXT",
            data: {
              content: "Flow ended."
            }
          }
        ])
      }
  }
}