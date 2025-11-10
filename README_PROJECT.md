# Company Directory Application

A modern, responsive React-based frontend application for browsing and filtering company data with advanced search capabilities.

## 🚀 Features

### Core Functionality
- **Data Display**: View 55+ companies in table or card layout
- **Advanced Filtering**:
  - Search by company name
  - Filter by industry
  - Filter by location
  - Filter by employee count range
- **Sorting**: Sort by name, location, industry, founded year, employees, or revenue
- **Pagination**: Configurable items per page (10, 20, 30, 50)
- **View Toggle**: Switch between table and card views
- **Responsive Design**: Mobile-first approach with breakpoints for tablet and desktop

### User Experience
- Loading states during data fetch
- Error handling with retry functionality
- Smooth animations and transitions
- Clean, modern UI with Tailwind CSS
- Hover effects and visual feedback

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **UI Library**: React 19
- **Styling**: Tailwind CSS v4
- **API**: Mock REST API with Next.js API Routes
- **State Management**: React Hooks (useState, useEffect, useMemo)

## 📁 Project Structure

```
/vercel/sandbox/
├── app/
│   ├── api/
│   │   └── companies/
│   │       └── route.js          # Mock API endpoint
│   ├── components/
│   │   ├── CompanyTable.js       # Table view component
│   │   ├── CompanyCard.js        # Card view component
│   │   ├── FilterPanel.js        # Filter controls
│   │   ├── Pagination.js         # Pagination component
│   │   └── ViewToggle.js         # View switcher
│   ├── layout.js                 # Root layout
│   ├── page.js                   # Main page with logic
│   └── globals.css               # Global styles
├── package.json
├── next.config.mjs
├── tailwind.config.js
└── README_PROJECT.md
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. **Clone the repository** (or navigate to the project directory)
   ```bash
   cd /vercel/sandbox
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📊 API Documentation

### GET /api/companies

Returns a list of all companies.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": 1,
      "name": "TechCorp Solutions",
      "location": "San Francisco, CA",
      "industry": "Technology",
      "founded": 2015,
      "employees": 250,
      "revenue": 45000000
    }
    // ... more companies
  ],
  "total": 55
}
```

## 🎨 Features Walkthrough

### 1. Filtering
- **Search**: Type in the search box to filter companies by name (case-insensitive)
- **Industry**: Select from dropdown to filter by specific industry
- **Location**: Select from dropdown to filter by location
- **Employee Range**: Filter companies by employee count ranges
- **Reset**: Clear all filters with one click

### 2. Sorting
Click on any table column header to sort:
- First click: Ascending order
- Second click: Descending order
- Visual indicators show current sort direction

### 3. Pagination
- Navigate through pages using Previous/Next buttons
- Jump to specific pages using page numbers
- Change items per page (10, 20, 30, 50)
- Shows current range and total results

### 4. View Modes
- **Table View**: Detailed tabular layout with sortable columns
- **Card View**: Mobile-friendly card layout with gradient headers

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Deploy**
   ```bash
   vercel
   ```

3. **Follow the prompts**
   - Link to existing project or create new
   - Configure project settings
   - Deploy!

### Deploy to Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build the project**
   ```bash
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod
   ```

### Deploy to Render

1. Create a new Web Service on [Render](https://render.com)
2. Connect your GitHub repository
3. Configure:
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
4. Deploy!

## 🧪 Testing

The application has been tested for:
- ✅ Successful build with no compilation errors
- ✅ API endpoint functionality
- ✅ Data fetching and display
- ✅ All filter combinations
- ✅ Sorting functionality
- ✅ Pagination navigation
- ✅ View toggle
- ✅ Responsive design
- ✅ Loading and error states

## 📝 Code Quality

- Clean, modular component structure
- Efficient state management with useMemo for performance
- Proper error handling
- Responsive design patterns
- Semantic HTML
- Accessible UI components

## 🎯 Key Decisions

1. **Next.js App Router**: Chosen for modern React features and built-in API routes
2. **Tailwind CSS**: For rapid UI development and consistent styling
3. **Client-side Filtering**: All filtering/sorting done client-side for instant feedback
4. **useMemo Optimization**: Prevents unnecessary recalculations on re-renders
5. **Mock API**: Simulates real API with network delay for realistic UX

## 📹 Video Demonstration

For the video walkthrough, cover:
1. **Code Structure**: Explain the component hierarchy and data flow
2. **Key Features**: Demonstrate filtering, sorting, pagination, and view toggle
3. **Responsive Design**: Show how it adapts to different screen sizes
4. **API Integration**: Explain how data is fetched and managed
5. **State Management**: Discuss the use of React hooks and optimization

## 🤝 Contributing

This is an assignment project. For improvements or suggestions, please reach out!

## 📄 License

This project is created for educational/assignment purposes.

## 👨‍💻 Author

Created as part of a frontend development assignment demonstrating:
- React.js proficiency
- API integration skills
- UI/UX design capabilities
- State management expertise
- Responsive design implementation

---

**Live Demo**: Deploy and add your link here!
**GitHub Repository**: Add your repository link here!
