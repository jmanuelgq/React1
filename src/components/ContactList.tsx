import type { Contact } from "../data";
import "../contact.css";

type ContactListProps = {
    contacts: Contact[];
}

function ContactList({ contacts }:ContactListProps) {
  function handleClick():void{
    console.log("Button clicked")
  }
  return (   
  <>
    {contacts.length > 0 ? (<ul className="contact-list">
      {contacts.map((contact) => (
        <li key={contact} className="contact">{contact}</li>
      ))}
    </ul>) : 
      (<p>No hay contactos</p>
  )}
  <button onClick={(handleClick)} className="contact-button">Add Button</button>
    </>
  );
}

export default ContactList;