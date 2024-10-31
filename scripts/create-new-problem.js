const fs = require('fs');
const path = require('path');

// Get the directory name from the command line arguments
const isAddingPython = process.argv[2] === '--python';
const dirName = isAddingPython ? process.argv[3] : process.argv[2];

const files = ['README.md', 'index.js', 'index.test.js'];
if (isAddingPython) {
  console.log('adding python...');
  files.push(...['solution.py', 'test.py']);
}

if (!dirName) {
  console.error('Please provide a directory name.');
  process.exit(1);
}

// Create the directory
const dirPath = path.join(process.cwd(), dirName);
fs.mkdirSync(dirPath, { recursive: true });

// Create the files
const writtenFiles = [];
files.forEach((file) => {
  const filePath = path.join(dirPath, file);
  if (fs.existsSync(filePath)) {
    console.log('skipping ', file, ' as it already exists!');
    return;
  }
  fs.writeFileSync(filePath, '', 'utf8');
  writtenFiles.push(file);
});

const successLog = writtenFiles.reduce((str, file) => `${str} ${dirPath}/${file}\n`, '');
console.log(
  `\n\nDirectory and files created successfully in ${dirPath}:\n${successLog}`
);
