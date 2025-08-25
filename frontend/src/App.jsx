import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
} from "react-router-dom";
import "./App.css";
import WatchList from "./components/WatchList";
import Stocks from "./components/Stocks";

const App = () => {
  const [watchList, setWatchList] = useState([]);

  const addToWatchList = (stock) => {
    // Add stock to watchList
    fetch("http://localhost:5000/api/watchlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(stock),
    })
      .then((res) => res.json())
      .then((data) => {
        // Show an alert with the message received from the server
        alert(data.message);
        setWatchList([...watchList, stock]);
      })
      .catch((error) => console.error("Error adding to watchList:", error));
  };
  return (
    <Router>
      <nav>
        <NavLink to="/stocks">Stocks</NavLink>
        <NavLink to="/watchlist">WatchList</NavLink>
      </nav>
      <Routes>
        <Route
          path="/stocks"
          element={<Stocks addToWatchList={addToWatchList} />}
        />
        <Route
          path="/watchlist"
          element={<WatchList watchList={watchList} />}
        />
      </Routes>
    </Router>
  );
};

export default App;
