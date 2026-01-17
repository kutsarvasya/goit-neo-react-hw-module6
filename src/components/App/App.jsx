// import { useState } from "react";

import ContactForm from "../ContactForm/ContactForm";
import "./App.css";
import data from "../data.json";
import { useEffect, useState } from "react";
import ContactList from "../ContactList/ContactList";
import SearchBox from "../SearchBox/SearchBox";

const initialValue = () => {
  const savedValue = localStorage.getItem("contacts");
  if (!savedValue) {
    return data;
  }

  const parsedValue = JSON.parse(savedValue);

  return parsedValue.length > 0 ? parsedValue : data;
};

function App() {
  const [contacts, setContacts] = useState(initialValue);
  const [filter, setFilter] = useState("");

  useEffect(() => {
    localStorage.setItem("contacts", JSON.stringify(contacts));
  }, [contacts]);

  const addContact = (newContact) => {
    setContacts((prevContacts) => [...prevContacts, newContact]);
  };

  const deleteContact = (contactId) => {
    setContacts((prevContacts) =>
      prevContacts.filter((contact) => contact.id !== contactId)
    );
  };
  const visibleContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(filter.toLowerCase())
  );
  return (
    <>
      <h1>PHONEBOOK</h1>
      <ContactForm addContact={addContact} />
      <SearchBox value={filter} onFilter={setFilter} />
      <ContactList contacts={visibleContacts} onDelete={deleteContact} />
    </>
  );
}

export default App;
