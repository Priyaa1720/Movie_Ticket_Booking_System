import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import Layout from "./pages/Layout";
import Home from "./pages/Home";
import Movies from "./pages/Movies";
import MoviesDetails from "./pages/MoviesDetails";
import BookTicket from "./pages/BookTicket";
import Login from "./pages/Login";
import SignUp from "./pages/SignUp";
import Orders from "./pages/Orders";
import AdminDashboard from "./admin/AdminDashboard";
import AddMovies from "./admin/AddMovies";
import EditMovie from "./admin/EditMovie";
import ProtectedRoute from "./routes/ProtectedRoute";
import BookingInfo from "./pages/BookingInfo";
import BookingPayment from "./pages/BookingPayment";
const App=()=>{
const myRouter = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, // This wraps all pages with Navbar/Footer
    children: [
      // Home page
      { index: true, element: <Home /> },

      // Movies pages
      { path: "movies", element: <Movies /> },
      { path: "movies/:id", element:<MoviesDetails/>},
      { path: "book/:id", element:<ProtectedRoute><BookingInfo /></ProtectedRoute>},
      { path: "book/:id/seats", element: <ProtectedRoute><BookTicket /></ProtectedRoute> },
      {
  path: "book/:id/payment",
  element: <ProtectedRoute><BookingPayment /></ProtectedRoute>
},

      // Orders page (protected)
      { path: "orders", element: <ProtectedRoute><Orders /></ProtectedRoute> },

      // Admin dashboard (protected)
      { path: "admin", element: <ProtectedRoute role="ADMIN"><AdminDashboard /></ProtectedRoute> },

      // Add movie (admin only)
      { path: "admin/addmovies", element: <ProtectedRoute role="ADMIN"><AddMovies /></ProtectedRoute> },

      // Edit movie (admin only)
      { path: "admin/edit/:id", element: <ProtectedRoute role="ADMIN"><EditMovie /></ProtectedRoute> },

      // Auth pages
      { path: "login", element: <Login /> },
      { path: "signup", element: <SignUp /> },
    ],
  },
]);
return(
  <RouterProvider router={myRouter}></RouterProvider>
)
}

export default App;