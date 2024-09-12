const fs = require('fs');
const path = require('path');

// Get the directory name from the command line arguments
const dirName = process.argv[2];

if (!dirName) {
  console.error('Please provide a directory name.');
  process.exit(1);
}

// Create the directory
const dirPath = path.join(process.cwd(), dirName);
fs.mkdirSync(dirPath, { recursive: true });

// Create the files
const files = ['README.md', 'index.js', 'index.test.js'];

files.forEach((file) => {
  const filePath = path.join(dirPath, file);
  fs.writeFileSync(filePath, '', 'utf8');
});

console.log(
  `Directory and files created successfully in ${dirPath}:\n  ${dirPath}/index.js\n  ${dirPath}/index.test.js\n ${dirPath}/README.md`
);
