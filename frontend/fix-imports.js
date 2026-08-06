const fs = require('fs');
const path = require('path');

const srcDir = path.join('d:\\Projects\\co-guide\\frontend\\src');

// Map of filename -> correct absolute-like path relative to src
const fileMap = {
  // context
  'UserContext': 'context/UserContext',
  
  // components
  'AcademicPerformance': 'components/AcademicPerformance',
  'CareerCompanion': 'components/CareerCompanion',
  'GoogleLogo': 'components/GoogleLogo',
  'ProfileModal': 'components/ProfileModal',
  'ProgessTracking': 'components/ProgessTracking',
  
  // pages
  'ContentPage': 'pages/ContentPage',
  'Dashboard': 'pages/Dashboard',
  'HomePage': 'pages/HomePage',
  'LoginPage': 'pages/LoginPage',
  'QuizPage': 'pages/QuizPage',
  'Sign': 'pages/Sign',
  'UpdateProfile': 'pages/UpdateProfile',
  'feedback': 'pages/feedback',
  'search': 'pages/search',
  
  // templates
  'GenerateResume': 'templates/GenerateResume',
  'ResumeTemplate': 'templates/ResumeTemplate',
  'ResumeTemplate2': 'templates/ResumeTemplate2',
  'ResumeTemplate4': 'templates/ResumeTemplate4',
  'chronTemplate': 'templates/chronTemplate',
  'fresher': 'templates/fresher',
  
  // css in styles
  'chronTemplate.css': 'styles/chronTemplate.css',
  'ContentPage.css': 'styles/ContentPage.css',
  'Dashboard.css': 'styles/Dashboard.css',
  'fresher.css': 'styles/fresher.css',
  'GenerateResume.css': 'styles/GenerateResume.css',
  'ProfileModal.css': 'styles/ProfileModal.css',
  'ResumeTemplate.css': 'styles/ResumeTemplate.css',
  'ResumeTemplate2.css': 'styles/ResumeTemplate2.css',
  'ResumeTemplate4.css': 'styles/ResumeTemplate4.css',
  'search.css': 'styles/search.css',
  'Sign.css': 'styles/Sign.css',
  
  // css in root
  'App.css': 'App.css',
  'index.css': 'index.css',
  'style.css': 'style.css',
  
  // assets
  'background.jpg': 'assets/background.jpg',
  'imageUploadLogo.png': 'assets/imageUploadLogo.png',
  'logo.svg': 'assets/logo.svg'
};

function getFiles(dir, filesList = []) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      getFiles(fullPath, filesList);
    } else if (fullPath.endsWith('.js')) {
      filesList.push(fullPath);
    }
  }
  return filesList;
}

const jsFiles = getFiles(srcDir);

for (const file of jsFiles) {
  let content = fs.readFileSync(file, 'utf8');
  let changed = false;
  
  const currentDir = path.dirname(file);
  const re = /import\s+(?:(?:\{[^}]*\}|\w+)\s+from\s+)?['"]([^'"]+)['"]/g;
  
  content = content.replace(re, (match, importPath) => {
    // If it's not a relative import (like 'react', 'axios'), leave alone
    if (!importPath.startsWith('.')) return match;
    
    // Extract base name of the imported file
    let baseName = importPath.split('/').pop();
    if (!baseName.includes('.')) {
      // In JS imports, if no extension is provided, assume it matches a key
    }
    // Handle specific cases for src/ style imports a bit differently if needed,
    // but the mapping should work.
    
    let key = baseName;
    if (baseName === 'imageUploadLogo.png' && importPath.includes('src/')) {
        key = 'imageUploadLogo.png';
    }

    if (fileMap[key]) {
      // calculate new relative path
      const targetAbsPath = path.join(srcDir, fileMap[key]);
      let newRel = path.relative(currentDir, targetAbsPath).replace(/\\/g, '/');
      if (!newRel.startsWith('.')) {
        newRel = './' + newRel;
      }
      if (newRel !== importPath) {
        changed = true;
        // console.log(`Replacing ${importPath} with ${newRel} in ${file}`);
        return match.replace(importPath, newRel);
      }
    }
    
    // Also handle cases like '../src/imageUploadLogo.png' -> just 'imageUploadLogo.png' in fileMap
    if (importPath.includes('imageUploadLogo')) {
        let newRel = path.relative(currentDir, path.join(srcDir, 'assets/imageUploadLogo.png')).replace(/\\/g, '/');
        if (!newRel.startsWith('.')) newRel = './' + newRel;
        if(newRel !== importPath) {
            changed = true;
            return match.replace(importPath, newRel);
        }
    }
    
    return match;
  });

  if (changed) {
    fs.writeFileSync(file, content, 'utf8');
    console.log(`Updated ${file}`);
  }
}
console.log('Done!');
