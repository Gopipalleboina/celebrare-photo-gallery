# Celebrare Photo Gallery App

This project is a **React Photo Gallery Web App** built as part of the **Frontend Intern Pre-Screening Assignment for Celebrare**.

The application fetches photos from a public API, displays them in a responsive grid, allows users to search by author name, and mark photos as favourites.

## 🚀 Tech Stack

- React (Vite)
- Tailwind CSS
- JavaScript
- React Hooks

## 📌 Features

### 1. Fetch Photos from API
- Photos are fetched from the Picsum API.
- Loading spinner is shown while fetching.
- Error message appears if the API fails.

### 2. Responsive Photo Grid
- Desktop → 4 columns  
- Tablet → 2 columns  
- Mobile → 1 column

### 3. Search Filter
- Real-time filtering of photos by **author name**.
- No additional API calls are made.

### 4. Favourites System
- Users can mark photos as favourites.
- Implemented using **useReducer**.
- Favourites persist using **localStorage**.

### 5. Custom Hook
Data fetching logic is extracted into a custom hook called:

`useFetchPhotos`

### 6. Performance Optimization
- **useCallback** is used for the search handler.
- **useMemo** is used to compute the filtered photo list.

## 📷 API Used

https://picsum.photos/v2/list?limit=30

## 🛠 Project Setup

Clone the repository:

```bash
git clone https://github.com/Gopipalleboina/celebrare-photo-gallery
```

Navigate to the project folder:

```bash
cd celebrare-photo-gallery
```

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

The application will run on:

```
http://localhost:5173
```

## 👨‍💻 Author

Gopi
