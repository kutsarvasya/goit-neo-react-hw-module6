import { FaPhoneAlt, FaUser } from "react-icons/fa";
import s from "../ContactList/ContactList.module.css";
const Contact = ({ contact, onDelete }) => {
  return (
    <div className={s.item}>
      <div className={s.info}>
        <p className={s.text}>
          <FaUser className={s.icon} />
          {contact.name}
        </p>
        <p className={s.text}>
          <FaPhoneAlt className={s.icon} />
          {contact.number}
        </p>
      </div>
      <button onClick={() => onDelete(contact.id)}>delete</button>
    </div>
  );
};
export default Contact;
