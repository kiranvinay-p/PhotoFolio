# 📸 PhotoFolio

A modern, responsive photo album application built with React and Firebase Firestore. PhotoFolio allows users to organize their memories into albums, upload image URLs, manage photos, and browse their collections through an interactive gallery.

## ✨ Features

- **Album Management**
  - Create and view photo albums.
  - Automatically initialize a default album named `first`.
  - Browse individual albums.

- **Image Management**
  - Add images using a title and image URL.
  - Update image titles and URLs.
  - Delete images from albums.
  - View images in a responsive grid layout.

- **Interactive Gallery**
  - Full-screen image carousel.
  - Navigate between images.
  - Search images by title.
  - Hover actions for editing and deleting images.

- **User Interface**
  - Modern and responsive design.
  - Mobile, tablet, and desktop support.
  - Loading indicators and toast notifications.
  - Form validation and user-friendly interactions.

## 🛠️ Tech Stack

| Technology             | Purpose                           |
| ---------------------- | --------------------------------- |
| React.js               | Frontend application              |
| JavaScript             | Application logic                 |
| CSS Modules            | Component-level styling           |
| Firebase               | Backend services                  |
| Cloud Firestore        | Database                          |
| Vite                   | Development server and build tool |
| React Toastify         | Toast notifications               |
| React Spinner Material | Loading indicators                |

## 📁 Project Structure

```text
PhotoFolio/
├── public/
│   └── assets/             # Application icons and images
├── src/
│   ├── components/
│   │   ├── Navbar/
│   │   ├── AlbumsList/
│   │   ├── AlbumForm/
│   │   ├── ImagesList/
│   │   ├── ImageForm/
│   │   └── Carousel/
│   ├── firebase.js         # Firebase initialization
│   ├── App.jsx             # Root application component
│   ├── App.css             # Global styles
│   └── main.jsx            # Application entry point
├── .env                    # Firebase environment variables
├── .env.example            # Environment variable template
├── .gitignore
├── index.html
├── package.json
├── package-lock.json
└── README.md
```

_The component folder structure may vary depending on your implementation._

## ⚙️ Prerequisites

Make sure you have the following installed:

- Node.js (LTS recommended)
- npm
- A Firebase account
- A Firebase project with Cloud Firestore enabled

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd PhotoFolio
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure Firebase

Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).

Enable **Cloud Firestore** and create a web application in your Firebase project.

### 4. Configure environment variables

Create a `.env` file in the project root:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Replace the placeholder values with your Firebase web app configuration.

Refer to `.env.example` for the required variable names.

### 5. Start the development server

```bash
npm run dev
```

Open the local URL displayed in your terminal, usually:

```text
http://localhost:5173
```

## 🗄️ Firestore Database Structure

PhotoFolio uses a nested Firestore collection structure.

```text
albums/
  └── {albumId}/
      ├── name: "first"
      ├── createdAt: Timestamp
      │
      └── images/
          └── {imageId}/
              ├── title: "My Photo"
              ├── url: "https://example.com/image.jpg"
              └── created: Timestamp
```

### Database Operations

| Operation                | Firestore Method |
| ------------------------ | ---------------- |
| Fetch albums             | `getDocs()`      |
| Create album             | `addDoc()`       |
| Initialize default album | `setDoc()`       |
| Fetch images             | `getDocs()`      |
| Add image                | `addDoc()`       |
| Update image             | `updateDoc()`    |
| Delete image             | `deleteDoc()`    |

Images are stored as subcollections under their respective album documents.

## 🧪 Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Create production build
npm run preview   # Preview production build
```

Run these commands from the project root.

## 🔒 Security and Environment Variables

- Firebase configuration is loaded through Vite environment variables.
- `.env` is excluded from Git.
- `.env.example` provides a configuration template.
- Never commit Firebase service-account private keys or other server-side secrets.
- Configure Firestore Security Rules to control database access.

**Note:** Firebase web API keys are exposed in client-side applications. Protect your database through Firebase Security Rules and appropriate API key restrictions.

## 📱 Responsive Design

The application supports:

- Desktop screens with a spacious album and image grid.
- Tablet screens with a compact two-column layout.
- Mobile screens with responsive album cards and image previews.

## 🔮 Future Enhancements

- Firebase Authentication and user-specific albums.
- Direct image uploads using Firebase Storage.
- Image sharing and download functionality.
- Album cover customization.
- Pagination for large image collections.
- Image metadata and timestamps.

## 👨‍💻 Author

Developed as a React and Firebase project to demonstrate component-based architecture, CRUD operations, Firestore integration, and responsive UI development.

---

**PhotoFolio – Your Moments. Your Story.**
