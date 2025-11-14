const { default: app } = require("../dist/index.js");

module.exports = (req, res) => {
  return app(req, res);
};
