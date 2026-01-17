import { Field, Form, Formik } from "formik";
import s from "./SearchBox.module.css";

const SearchBox = ({ value, onFilter }) => {
  return (
    <div>
      <h2 className={s.title}>Find contacts by name</h2>
      <Formik>
        <Field
          type="text"
          name="search"
          value={value}
          onChange={() => onFilter(event.target.value)}
          placeholder="Search contact..."
          className={s.searchInput}
        />
      </Formik>
    </div>
  );
};
export default SearchBox;
