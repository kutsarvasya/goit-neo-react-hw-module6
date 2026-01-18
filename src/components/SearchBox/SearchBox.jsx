import { Field, Form, Formik } from "formik";
import s from "./SearchBox.module.css";
import { useDispatch } from "react-redux";
import { changeFilter } from "../../redux/filtersSlice";

const SearchBox = () => {
  const dispatch = useDispatch();

  return (
    <div>
      <h2 className={s.title}>Find contacts by name</h2>
      <Formik>
        <Field
          type="text"
          name="search"
          onChange={() => dispatch(changeFilter(event.target.value))}
          placeholder="Search contact..."
          className={s.searchInput}
        />
      </Formik>
    </div>
  );
};
export default SearchBox;
