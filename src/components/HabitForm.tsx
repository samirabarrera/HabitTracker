import React from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useDispatch } from "react-redux";
import { addHabit } from "../features/habits/habitSlice";
import { type Habit } from "../models/Habit";
import "./habitform.css";

const validationSchema = Yup.object({
  name: Yup.string()
    .required("El nombre es obligatorio")
    .min(3, "El nombre debe tener al menos 3 caracteres"),
  category: Yup.string().required("Requerido"),
  frequency: Yup.string().required("Requerido"),
});

export const HabitForm: React.FC = () => {
  const dispatch = useDispatch();

  return (
    <div className="habit-form-container">
      <h2>Nuevo Hábito</h2>

      <Formik
        initialValues={{
          name: "",
          category: "health",
          frequency: "daily",
        }}
        validationSchema={validationSchema}
        onSubmit={(values, { resetForm }) => {
          const categoryTyped = values.category as Habit["category"];
          const frequencyTyped = values.frequency as Habit["frequency"];

          dispatch(
            addHabit({
              id: Date.now().toString(),
              name: values.name,
              category: categoryTyped,
              frequency: frequencyTyped,
              completed: false,
            })
          );

          resetForm();
        }}
      >
        {() => (
          <Form>
            <div className="form-group">
              <label htmlFor="name">Nombre del Hábito</label>
              <Field
                name="name"
                type="text"
                className="form-control"
                placeholder="Ej. Leer 5 páginas"
              />
              <ErrorMessage name="name" component="div" className="error-msg" />
            </div>

            <div className="form-group">
              <label htmlFor="category">Categoría</label>
              <Field name="category" as="select" className="form-control">
                <option value="health">Salud</option>
                <option value="productivity">Productividad</option>
                <option value="mindset">Mentalidad</option>
                <option value="fitness">Fitness</option>
                <option value="other">Otro</option>
              </Field>
              <ErrorMessage
                name="category"
                component="div"
                className="error-msg"
              />
            </div>

            <div className="form-group">
              <label htmlFor="frequency">Frecuencia</label>
              <Field name="frequency" as="select" className="form-control">
                <option value="daily">Diaria</option>
                <option value="weekly">Semanal</option>
                <option value="monthly">Mensual</option>
              </Field>
              <ErrorMessage
                name="frequency"
                component="div"
                className="error-msg"
              />
            </div>

            <button type="submit" className="btn-submit">
              Agregar Hábito
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};
