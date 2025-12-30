import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <div>
//         <a href="https://vite.dev" target="_blank">
//           <img src={viteLogo} className="logo" alt="Vite logo" />
//         </a>
//         <a href="https://react.dev" target="_blank">
//           <img src={reactLogo} className="logo react" alt="React logo" />
//         </a>
//       </div>
//       <h1>Vite + React</h1>
//       <div className="card">
//         <button onClick={() => setCount((count) => count + 1)}>
//           count is {count}
//         </button>
//         <p>
//           Edit <code>src/App.jsx</code> and save to test HMR
//         </p>
//       </div>
//       <p className="read-the-docs">
//         Click on the Vite and React logos to learn more
//       </p>
//     </>
//   )
// }

// export default App
// import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
// import Storefront from "./pages/Storefront";
 
// const queryClient = new QueryClient();

// export default function App() {
//   return (
//     <QueryClientProvider client={queryClient}>
//       <Storefront />
//     </QueryClientProvider>
//   );
// }

import { Routes, Route } from "react-router-dom";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import Storefront from "./pages/Storefront";
import Checkout from "./pages/Checkout"; 
import AdminDashboard  from "./pages/AdminDashboard"
import Login from "./pages/Login";
import Register from "./pages/Register";

const queryClient = new QueryClient();
const UserRoute = ({ children }) => {
  const token =
    localStorage.getItem("user_token") ||
    localStorage.getItem("admin_token");
  return token ? children : <Navigate to="/login" />;
};

const AdminRoute = ({ children }) => {
  const token = localStorage.getItem("admin_token");
  return token ? children : <Navigate to="/login" />;
};

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* Storefront */}
        <Route
          path="/"
          element={
            <UserRoute>
              <Storefront />
            </UserRoute>
          }
        />

        {/* Checkout */}
        <Route
          path="/checkout/:orderId"
          element={
            <UserRoute>
              <Checkout />
            </UserRoute>
          }
        />

        {/* Admin */}
        <Route
          path="/admin"
          element={
            <AdminRoute>
              <AdminDashboard />
            </AdminRoute>
          }
        />
      </Routes>
    </QueryClientProvider>
  );
}



