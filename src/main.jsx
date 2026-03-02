import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import { SchoolProvider } from "./CONTEXT/SchoolContext.jsx";
import { StudentProvider } from "./CONTEXT/StudentContext.jsx";
import { EventsProvider } from "./CONTEXT/EventsContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <SchoolProvider>
        <StudentProvider>
          <EventsProvider>
            <App />
          </EventsProvider>
        </StudentProvider>
      </SchoolProvider>
    </BrowserRouter>
  </StrictMode>
);