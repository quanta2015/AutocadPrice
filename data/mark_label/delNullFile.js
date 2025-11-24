const fs = require('fs');
const path = require('path');

function findEmptyTxtFiles(dir, baseDir = dir) {
  const results = [];
  
  try {
    const items = fs.readdirSync(dir);
    
    for (const item of items) {
      const fullPath = path.join(dir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        // 递归搜索子目录
        results.push(...findEmptyTxtFiles(fullPath, baseDir));
      } else if (stat.isFile() && path.extname(item).toLowerCase() === '.txt') {
        // 检查txt文件是否为空
        const fileStats = fs.statSync(fullPath);
        if (fileStats.size === 0) {
          // 计算相对路径
          const relativePath = path.relative(baseDir, fullPath);
          results.push(relativePath);
        }
      }
    }
  } catch (error) {
    console.error(`Error reading directory ${dir}:`, error.message);
  }
  
  return results;
}

// 使用方法：从当前目录开始搜索
const startDir = process.cwd(); // 或者指定其他目录，如：'/path/to/start'
const emptyFiles = findEmptyTxtFiles(startDir);

console.log('空的txt文件:');
if (emptyFiles.length === 0) {
  console.log('没有找到空的txt文件');
} else {
  emptyFiles.forEach(file => {
    console.log(file);
  });
}