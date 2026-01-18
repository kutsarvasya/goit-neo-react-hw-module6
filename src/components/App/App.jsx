// import { useState } from "react";

import ContactForm from "../ContactForm/ContactForm";
import "./App.css";

import ContactList from "../ContactList/ContactList";
import SearchBox from "../SearchBox/SearchBox";

function App() {
  return (
    <>
      <h1>PHONEBOOK</h1>
      <ContactForm />
      <SearchBox />
      <ContactList />
    </>
  );
}

export default App;
