import { useState } from "react";
import InputForm from "./Components/InputForm";
import BodyForm from "./Components/BodyForm";
import PreviewList from "./Components/PreviewList";
import "./App.css";

export default function App() {
  const [savedItems, setSavedItems] = useState([]);

  function handleFormData(data) {
    setSavedItems((prev) => [...prev, data]);
  }

  return (
    <div className="app-container">
      <InputForm onSubmit={handleFormData} />
      <BodyForm onSubmit={handleFormData} />
      <PreviewList items={savedItems} />
    </div>
  );
}
