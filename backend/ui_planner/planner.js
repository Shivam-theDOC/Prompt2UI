function planUi(result) {
  const { resultType, text, data } = result || {};

  if (resultType === 'comparison') {
    return {
      ui: [
        { blockId: 'text', type: 'TEXT', data: { content: text || 'Comparison result' } },
        { blockId: 'comparison', type: 'TABLE', data: data || {} }
      ]
    };
  }

  if (resultType === 'documents') {
    return {
      ui: [
        { blockId: 'docs', type: 'CARD_LIST', data: data || {} }
      ]
    };
  }

  if (resultType === 'form') {
    return {
      ui: [
        { blockId: 'form', type: 'FORM', data: data || {} }
      ]
    };
  }


  return {
    ui: [
      { blockId: 'text', type: 'TEXT', data: { content: text || 'Response' } }
    ]
  };
}

module.exports = { planUi };
