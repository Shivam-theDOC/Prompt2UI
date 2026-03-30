const policyConfig = require('../config/policy.json');

exports.getPolicyByName = (policyName) => {
    return policyConfig[policyName];
};
