const fs = require('fs');
const path = require('path');

const sourceDir = path.join(__dirname, '.skills-source');
const destDir = path.join(__dirname, '.claude', 'skills');

if (!fs.existsSync(destDir)) {
  fs.mkdirSync(destDir, { recursive: true });
}

function findSkillFiles(dir, baseDir) {
  let results = [];
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.git' || entry.name === 'node_modules') continue;
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results = results.concat(findSkillFiles(fullPath, baseDir));
    } else if (entry.name.toLowerCase() === 'skill.md') {
      results.push(fullPath);
    }
  }
  return results;
}

function copyDirRecursive(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    if (entry.name === '.git') continue;
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDirRecursive(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

const repos = fs.readdirSync(sourceDir, { withFileTypes: true }).filter(e => e.isDirectory());

for (const repo of repos) {
  const repoPath = path.join(sourceDir, repo.name);
  console.log(`\nExamining repo: ${repo.name}`);
  const skillFiles = findSkillFiles(repoPath, repoPath);

  if (skillFiles.length > 0) {
    for (const sf of skillFiles) {
      const skillFolder = path.dirname(sf);
      const rel = path.relative(repoPath, skillFolder);
      const targetName = rel === '' ? repo.name : `${repo.name}_${rel.replace(/[\/\\]/g, '_')}`;
      const destSkillDir = path.join(destDir, targetName);
      copyDirRecursive(skillFolder, destSkillDir);
      console.log(`  Copied skill folder to: .claude/skills/${targetName}`);
    }
  } else {
    // Whole repo
    const destSkillDir = path.join(destDir, repo.name);
    copyDirRecursive(repoPath, destSkillDir);
    console.log(`  Copied whole repo to: .claude/skills/${repo.name}`);
  }
}

console.log('\n--- Final list of installed skills in .claude/skills/ ---');
const installed = fs.readdirSync(destDir);
installed.forEach(item => console.log(`- ${item}`));
