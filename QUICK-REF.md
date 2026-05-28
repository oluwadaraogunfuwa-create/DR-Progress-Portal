# Quick Reference Card 📋

## File Locations
```
/workspaces/DR-Progress-Portal/
├── index.html          ← Open this to start
├── styles.css          
├── app.js              
├── sample-data.json    
└── Documentation files
```

## Getting Started (3 Steps)

### Step 1: Open
```
1. Navigate to /workspaces/DR-Progress-Portal/
2. Double-click index.html
3. Browser opens automatically
```

### Step 2: Load Sample Data (Optional)
```javascript
// Open console (F12)
// Paste and run:
const sampleData = {
    education: [{
        id: Date.now(),
        name: 'Your Course',
        institution: 'School Name',
        startDate: '2024-01-01',
        endDate: '2024-06-01',
        status: 'completed',
        progress: 100,
        skills: ['Skill1', 'Skill2'],
        description: 'Description here'
    }],
    projects: [],
    skills: []
};
localStorage.setItem('drPortfolioData', JSON.stringify(sampleData));
location.reload();
```

### Step 3: Add Your Data
```
1. Click "Education" tab
2. Click "+ Add Education"
3. Fill form and click "Add"
4. Repeat for Projects and Skills
5. Watch dashboard update!
```

## Main Sections

| Section | Purpose | What You Add |
|---------|---------|--------------|
| **Overview** | Dashboard & stats | Nothing (auto-calculated) |
| **Education** | Learning timeline | Courses, certifications |
| **Projects** | Portfolio showcase | Built projects with links |
| **Skills** | Expertise list | Technical skills & levels |

## Quick Actions

| Action | How |
|--------|-----|
| Add Entry | Click "+ Add [Type]" button |
| Delete Entry | Click "Delete" on any item |
| Export Data | Click "Export Portfolio" footer |
| Navigate | Click section names in header |
| Toggle Form | Click "+ Add" then click to hide |

## Data Structure

```javascript
// Education Object
{
    id: 1717956000000,
    name: "Course Name",
    institution: "Institution",
    startDate: "2024-01-01",
    endDate: "2024-06-01",
    status: "completed",  // or "in-progress", "planned"
    progress: 85,         // 0-100
    skills: ["Skill1", "Skill2"],
    description: "Details"
}

// Project Object
{
    id: 1717956000000,
    name: "Project Name",
    description: "What it does",
    technologies: ["React", "Node.js"],
    startDate: "2024-01-01",
    endDate: "2024-05-01",
    status: "completed",  // or "in-progress", "planned"
    progress: 100,        // 0-100
    repository: "https://github.com/...",
    demo: "https://example.com"
}

// Skill Object
{
    id: 1717956000000,
    name: "Skill Name",
    category: "frontend",  // frontend, backend, database, devops, tools, other
    proficiency: 85,       // 0-100
    years: 1.5             // decimal ok
}
```

## Keyboard Shortcuts

| Key | Action |
|-----|--------|
| F12 | Open Developer Tools |
| Ctrl+R | Refresh page |
| Ctrl+Shift+R | Hard refresh |
| Ctrl+Shift+I | Open DevTools |

## Statistics Calculated Automatically

- ✅ Total education entries
- ✅ Total projects
- ✅ Total skills
- ✅ Total hours invested
- ✅ Overall progress percentage
- ✅ Projects per month (timeline chart)

## Export Format

```json
{
    "education": [...],
    "projects": [...],
    "skills": [...]
}
```

Exported as: `portfolio-YYYY-MM-DD.json`

## Browser Storage Info

- **Storage**: LocalStorage (browser saves data)
- **Capacity**: ~5-10MB per domain
- **Persistent**: Until you clear browser cache
- **Secure**: Only accessible in this browser/domain
- **Backup**: Export regularly!

## Troubleshooting Quick Fixes

| Problem | Fix |
|---------|-----|
| Page won't load | Refresh (Ctrl+R) |
| Data not saving | Check browser storage enabled |
| Styling broken | Hard refresh (Ctrl+Shift+R) |
| Can't see forms | Might be hidden, click button again |
| Lost data | Restore from exported JSON file |

## Free Hosting Options

| Platform | Link | How |
|----------|------|-----|
| **GitHub Pages** | Free | Push to GitHub, enable Pages |
| **Netlify** | Free | Drag & drop or connect GitHub |
| **Vercel** | Free | Connect GitHub or upload |

## Documentation Map

- 📖 **README.md** - Overview and features
- 📚 **FEATURES.md** - Detailed feature list
- 🚀 **GUIDE.md** - Step-by-step guide
- 🌍 **DEPLOYMENT.md** - Hosting options
- ⚡ **This file** - Quick reference

## Pro Tips

1. **Export Weekly**: Use "Export Portfolio" to backup
2. **Be Honest**: Set realistic progress percentages
3. **Add Links**: Include GitHub and demo URLs
4. **Group Skills**: Organize by category
5. **Update Often**: Add projects regularly
6. **Check Mobile**: Test on phone before sharing
7. **Share Link**: Deploy and send URL to employers

## Common Patterns

### Good Education Entry
```
Name: React Advanced Patterns
Institution: Frontend Masters
Start: 2024-06-01
End: (empty - ongoing)
Status: In Progress
Progress: 65%
Skills: React Hooks, Context API, Performance
Description: Learning advanced React patterns and optimization techniques
```

### Good Project Entry
```
Name: E-Commerce Platform
Description: Full-stack online store with cart and payment processing
Technologies: React, Node.js, MongoDB, Stripe
Start: 2024-03-01
End: 2024-05-30
Status: Completed
Progress: 100%
Repository: https://github.com/username/ecommerce
Demo: https://ecommerce-demo.vercel.app
```

### Good Skill Entry
```
Name: React
Category: Frontend
Proficiency: 85%
Years: 1.5
```

## Help Resources

- **Getting Started**: See GUIDE.md
- **Features**: See FEATURES.md
- **Deployment**: See DEPLOYMENT.md
- **Code**: Check app.js comments
- **Styling**: Check styles.css

---

**Everything is ready to use! Open index.html and start building your portfolio! 🚀**
