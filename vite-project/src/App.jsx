
// import './App.css'
// import Nav from './Components/Nav/Nav'

// function App() {
 

//   return (
//     <>
//       {/* Hello World */}
//       <Nav/>
//  </>
//   )
// }

// export default App
import React from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Nav from "./components/Nav";
import ProductList from "./components/ProductList";
import ProductForm from "./Components/ProductForm";
import Login from "./components/Login";
import PrivateRoute from "./Components/PrivateRoute";

function App() {
  return (
    <>
      <Nav />
      <div className="container content-wrapper">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route
            path="/products"
            element={
              <PrivateRoute>
                <ProductList />
              </PrivateRoute>
            }
          />
          <Route
            path="/products/new"
            element={
              <PrivateRoute>
                <ProductForm />
              </PrivateRoute>
            }
          />
          <Route
            path="/products/:id"
            element={
              <PrivateRoute>
                <ProductForm />
              </PrivateRoute>
            }
          />
          <Route path="/" element={<Navigate to="/products" replace />} />
          <Route path="*" element={<Navigate to="/products" replace />} />
        </Routes>
      </div>
    </>
  );
}

export default App;