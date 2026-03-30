const { planUi } = require("../../ui_planner/planner");
const policy = require("../../policies/passwordPolicy");

exports.handleStep = (session, input) => {
  switch (session.step) {
    case "START":
      session.step = "SHOW_POLICY";
      return {
        session,
        response: planUi([
          {
            resultType: "text",
            text: policy.getPolicy("password_policy"),
          },
          {
            type: "TEXT",
            data: {
              content: "Still need help?",
            },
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

      return {
        session,
        response: planUi([
          {
            type: "TEXT",
            data: {
              content: "Password updated successfully!"
            }
          }
        ])
      }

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