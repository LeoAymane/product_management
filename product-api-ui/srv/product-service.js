const cds = require('@sap/cds');

module.exports = cds.service.impl(function () {
  const { Products } = this.entities;
  const allowed = new Set(['drinks', 'grocery']);

  const ensureValidCategory = (req) => {
    const { category } = req.data;
    if (!category || !allowed.has(category)) {
      req.error(400, "Category must be either 'drinks' or 'grocery'");
    }
  };

  this.before('CREATE', Products, (req) => {
    ensureValidCategory(req);
    const now = new Date().toISOString();
    if (!req.data.creation_date) req.data.creation_date = now;
    req.data.updated_date = null;
  });

  this.before('UPDATE', Products, (req) => {
    if (req.data.category !== undefined) {
      ensureValidCategory(req);
    }
    req.data.updated_date = new Date().toISOString();
  });

  // CAP will handle CREATE, UPDATE, DELETE with proper transaction management
  // The before hooks above will still run for validation
});
