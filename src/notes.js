const { marked } = require('marked');

const toHtml = (markdown) => marked.parse(markdown);

module.exports = { toHtml };
