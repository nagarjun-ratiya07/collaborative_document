# CollabEdit - Real-time Collaborative Document Editor

A modern, beautiful, and feature-rich real-time collaborative document editor built with React, JavaScript, and Node.js.

## ✨ Features

### 🎨 Modern & Classic UI Design
- **Beautiful Interface**: Clean, modern design with classic elements
- **Responsive Layout**: Works perfectly on desktop, tablet, and mobile devices
- **Smooth Animations**: Framer Motion powered animations for delightful user experience
- **Gradient Backgrounds**: Subtle gradient backgrounds for visual appeal
- **Custom Scrollbars**: Styled scrollbars for better aesthetics

### 📄 Document Management
- **Document List**: View all your saved documents with search functionality
- **Real-time Collaboration**: Multiple users can edit the same document simultaneously
- **Auto-save**: Documents are automatically saved as you type
- **Document History**: Track creation and last modified dates
- **Search & Filter**: Quickly find documents using the search feature

### 🔧 Editor Features
- **Monaco Editor**: Professional code editor with syntax highlighting
- **Markdown Support**: Write and edit markdown documents
- **Real-time Sync**: See changes from other collaborators instantly
- **Collaboration Status**: See who's currently editing the document
- **Save Status**: Visual indicators for save status and last saved time

### 🚀 Performance & UX
- **Fast Loading**: Optimized loading states and smooth transitions
- **Error Handling**: Graceful error handling with user-friendly messages
- **Keyboard Shortcuts**: Enhanced editor experience
- **Status Indicators**: Real-time collaboration status and connection indicators

## 🛠️ Technology Stack

### Frontend
- **React 18** with JavaScript
- **Tailwind CSS** for styling
- **Framer Motion** for animations
- **Monaco Editor** for code editing
- **Socket.io Client** for real-time communication
- **Axios** for HTTP requests
- **React Router** for navigation

### Backend
- **Node.js** with Express
- **Socket.io** for real-time features
- **MongoDB** with Mongoose for data persistence
- **CORS** enabled for cross-origin requests

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or cloud instance)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd REAL-TIME
   ```

2. **Install dependencies**
   ```bash
   # Install server dependencies
   npm install
   
   # Install client dependencies
   cd client
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the server directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/collaborative-editor
   PORT=5000
   ```

4. **Start the development servers**
   ```bash
   # Start the backend server (from root directory)
   npm start
   
   # Start the frontend (from client directory)
   cd client
   npm start
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000` to see the application

## 📱 Usage

### Creating Documents
1. Click "New Document" from the home page or navbar
2. Start typing your content
3. The document will be automatically saved
4. Share the URL with collaborators

### Collaborating
1. Open a document URL in multiple browser tabs/windows
2. Start editing - changes will appear in real-time
3. See collaboration status and active users
4. All changes are automatically saved

### Managing Documents
1. View all documents on the home page
2. Use the search feature to find specific documents
3. Click on any document to open and edit
4. Documents are sorted by last modified date

## 🎨 Design Features

### Modern UI Elements
- **Glass Morphism**: Subtle transparency effects
- **Gradient Buttons**: Beautiful gradient call-to-action buttons
- **Card Layout**: Clean card-based document display
- **Hover Effects**: Interactive hover states and animations
- **Status Indicators**: Visual feedback for all actions

### Color Scheme
- **Primary**: Blue gradient (#3B82F6 to #1D4ED8)
- **Background**: Subtle gray gradients
- **Text**: Dark grays for readability
- **Accents**: Green for success states, red for errors

### Typography
- **Font**: Inter (Google Fonts)
- **Weights**: 300-800 for various text styles
- **Smooth Rendering**: Anti-aliased text for crisp display

## 🔧 Configuration

### Customization
- Modify colors in `tailwind.config.js`
- Update animations in `src/index.css`
- Customize editor settings in `DocumentEditor.tsx`

### Environment Variables
- `MONGODB_URI`: MongoDB connection string
- `PORT`: Server port (default: 5000)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🙏 Acknowledgments

- Monaco Editor for the excellent code editor
- Framer Motion for smooth animations
- Tailwind CSS for the utility-first styling
- Socket.io for real-time capabilities 
