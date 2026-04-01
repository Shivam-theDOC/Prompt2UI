function planUi(input) {
  const results = Array.isArray(input) ? input : [input];

  return {
    ui: results.map((result, index) => {
      const { resultType, text, data, actions } = result || {};

      if (resultType === "comparison") {
        return {
          blockId: `comparison_${index}`,
          type: "TABLE",
          data: data || {}, 
        };
      }

      if (resultType === "documents") {
        return {
          blockId: `docs_${index}`,
          type: "CARD_LIST",
          data: data || {},
        };
      }

      if (resultType === "form") {
        return {
          blockId: `form_${index}`,
          type: "FORM",
          data: data || {},
        };
      }

      return {
        blockId: `text_${index}`,
        type: "TEXT",
        data: { content: text || "Response" },
        actions: actions || [],
      };
    }),
  };
}

module.exports = { planUi };
