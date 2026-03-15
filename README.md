# Celebrare Photo Gallery App

This project is a **React Photo Gallery Web App** built as part of the **Frontend Intern Pre-Screening Assignment for Celebrare**.

The application fetches photos from a public API, displays them in a responsive grid, allows users to search by author name, and mark photos as favourites.

## 🚀 Tech Stack

- React (with Vite)
- Tailwind CSS
- JavaScript
- React Hooks

## 📌 Features

1. **Fetch Photos from API**
   - Photos are fetched from the Picsum API.
   - Loading and error states are handled.

2. **Responsive Photo Grid**
   - Desktop: 4 columns
   - Tablet: 2 columns
   - Mobile: 1 column

3. **Search Filter**
   - Real-time filtering of photos by author name.

4. **Favourites System**
   - Users can mark photos as favourites.
   - Implemented using **useReducer**.
   - Favourites persist using **localStorage**.

5. **Custom Hook**
   - Data fetching is handled inside a custom hook:
   - `useFetchPhotos`

6. **Performance Optimization**
   - `useCallback` used for search handler.
   - `useMemo` used to compute filtered photos.

## 📷 API Used

https://picsum.photos/v2/list?limit=30

## 🛠️ Project Setup

Clone the repository:

```bash
git clone <repository-link>
