import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { NotesProvider } from "./context/dashcontext.jsx";
import App from "./App.jsx";

createRoot(document.getElementById("root")).render(
  <NotesProvider>
    <StrictMode>
      <App />
    </StrictMode>
    
  </NotesProvider>,
);
