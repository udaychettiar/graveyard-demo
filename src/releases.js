const semver = require('semver');

const latest = (versions) => semver.rsort(versions.filter((v) => semver.valid(v)))[0];

module.exports = { latest };
