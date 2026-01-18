import { ErrorMessage, Field, Form, Formik } from "formik";
import { useId } from "react";
import { nanoid } from "nanoid";
import s from "./ContactForm.module.css";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { addContact } from "../../redux/contactsSlice";

const PhoneBookSchema = Yup.object().shape({
  name: Yup.string()
    .min(3, "Name must contain at least 3 characters")
    .max(50, "Name must contain at most 50 characters")
    .required("Name is required"),

  number: Yup.string()
    .min(3, "Phone number is too short")
    .max(50, "Phone number is too long")
    .required("Phone number is required"),
});

const ContactForm = () => {
  const nameFieldId = useId();
  const numberFieldId = useId();
  const dispatch = useDispatch();

  const handleSubmit = (values, { resetForm }) => {
    dispatch(addContact({ id: nanoid(), ...values }));
    resetForm();
  };

  return (
    <Formik
      initialValues={{ name: "", number: "" }}
      onSubmit={handleSubmit}
      validationSchema={PhoneBookSchema}
    >
      <Form className={s.form}>
        <div className={s.fieldWrapper}>
          <Field className={s.input} type="text" name="name" id={nameFieldId} />
          <label className={s.label} htmlFor={nameFieldId}>
            Name
          </label>
          <ErrorMessage name="name" component="span" className={s.error} />
        </div>
        <div className={s.fieldWrapper}>
          <Field
            className={s.input}
            type="tel"
            name="number"
            id={numberFieldId}
          />
          <label className={s.label} htmlFor={numberFieldId}>
            Number
          </label>
          <ErrorMessage name="number" component="span" className={s.error} />
        </div>
        <button className={s.button} type="submit">
          Add contact
        </button>
      </Form>
    </Formik>
  );
};
export default ContactForm;
