function build(blocks) {
  return {
    version: '1.0.0',
    requestId: `req-${Date.now()}`,
    timestamp: new Date().toISOString(),
    ui: blocks,
    meta: {}
  };
}

module.exports = { build };
