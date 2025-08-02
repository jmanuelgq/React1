import type { Contact } from "../data";
import "../contact.css";

type ContactListProps = {
    contacts: Contact[];
}

function ContactList({ contacts }:ContactListProps) {
  return (
    <ul className="contact-list">
      {contacts.map((contact) => (
        <li key={contact} className="contact">{contact}</li>
      ))}
    </ul>
  );
}

export default ContactList;