import type { Contact } from "../data";
import "../contact.css";
import { useState } from "react";

type ContactListProps = {
    contacts: Contact[];
}

function ContactList({ contacts }:ContactListProps) {
  const [listContacts, setListContacts] = useState<Contact[]>(contacts);
  const [count, setCount] = useState<number>(0);

  function handleClick():void{
    const newContact: Contact = prompt("Enter a new contact:") as string;
    setListContacts([...listContacts, newContact]);
    setCount(count+1);
  }

  function handleRemoveContact():void{
    const removeContact: Contact = prompt("Enter a new contact:") as string;
    const updatedContacts = listContacts.filter(((contact)=>removeContact != contact)
  );
  setListContacts(updatedContacts);
  setCount(count-1);
  }

  return (   
  <>
    <h2>Contacts: N. contacts {listContacts.length} - {count}</h2>
    {listContacts.length > 0 ? (<ul className="contact-list">
      {listContacts.map((contact) => (
        <li key={contact} className="contact">{contact}</li>
      ))}
    </ul>) : 
      (<p>No hay contactos</p>
  )}
  <button onClick={(handleClick)} className="contact-button">Add Contact</button>
  <button onClick={(handleRemoveContact)} className="contact-button">Remove Contact</button>
  </>
  );
}

export default ContactList;