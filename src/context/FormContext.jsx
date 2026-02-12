import React, { createContext, useContext, useReducer } from "react";

// Création du contexte pour le formulaire
const FormContext = createContext(null);

// État initial du formulaire
const initialState = {
  // Ville de départ
  depart: "",
  // Ville de destination
  destination: "",
  // Date du trajet (format ISO ou géré par le composant input)
  date: "",
  // Indique si une soumission est en cours
  loading: false,
  // Message d'erreur éventuel
  error: null,
};

// Types d'actions utilisés par le reducer
const actionTypes = {
  SET_FIELD: "SET_FIELD",
  RESET: "RESET",
  SUBMIT_START: "SUBMIT_START",
  SUBMIT_END: "SUBMIT_END",
  SET_ERROR: "SET_ERROR",
};

// Reducer qui applique les mises à jour d'état du formulaire
function reducer(state, action) {
  switch (action.type) {
    // Met à jour un champ spécifique (depart/destination/date)
    case actionTypes.SET_FIELD:
      return { ...state, [action.field]: action.value };
    // Réinitialise le formulaire à l'état initial
    case actionTypes.RESET:
      return { ...initialState };
    // Démarre la soumission (met loading = true)
    case actionTypes.SUBMIT_START:
      return { ...state, loading: true, error: null };
    // Termine la soumission (met loading = false)
    case actionTypes.SUBMIT_END:
      return { ...state, loading: false };
    // Définit un message d'erreur en cas d'échec
    case actionTypes.SET_ERROR:
      return { ...state, loading: false, error: action.error };
    default:
      return state;
  }
}

// Provider qui expose l'état et les helpers aux composants enfants
export const FormProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Helper pour mettre à jour un champ
  const setField = (field, value) =>
    dispatch({ type: actionTypes.SET_FIELD, field, value });

  // Réinitialiser le formulaire
  const resetForm = () => dispatch({ type: actionTypes.RESET });

  // Soumettre le formulaire de manière asynchrone.
  // onSubmit est un callback optionnel passé par le composant appelant.
  const submitForm = async (onSubmit) => {
    dispatch({ type: actionTypes.SUBMIT_START });
    try {
      // Si on fournit un callback de soumission, on l'appelle
      if (typeof onSubmit === "function") {
        await onSubmit({ ...state });
        console.log(state);
        
      }
      // Marque la fin de la soumission
      dispatch({ type: actionTypes.SUBMIT_END });
    } catch (err) {
      // En cas d'erreur, on stocke le message d'erreur
      dispatch({
        type: actionTypes.SET_ERROR,
        error: err?.message || String(err),
      });
    }
  };

  // Retourne un gestionnaire d'événement pour les inputs: (e) => setField(field, e.target.value)
  const getChangeHandler = (field) => (e) => setField(field, e.target.value);

  return (
    <FormContext.Provider
      value={{ state, setField, resetForm, submitForm, getChangeHandler }}
    >
      {children}
    </FormContext.Provider>
  );
};

// Hook personnalisé pour consommer le contexte
export const useFormContext = () => {
  const ctx = useContext(FormContext);
  if (!ctx)
    throw new Error("useFormContext must be used within a FormProvider");
  return ctx;
};

export default FormContext;
