const { cpSync } = require('node:fs');
const { join } = require('node:path');

const blog = join(__dirname, '..');
cpSync(join(blog, '..', 'img'), join(blog, 'public', 'img'), { recursive: true });
