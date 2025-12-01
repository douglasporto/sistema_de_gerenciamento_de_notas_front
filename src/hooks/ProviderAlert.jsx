import { createContext, useContext, useState } from "react";

const AlertContext = createContext();

const ProviderAlert = ({ children }) => {
  const [alert, setAlert] = useState("");
  const [success, setSuccess] = useState("");

  return (
    <AlertContext.Provider value={{ alert, setAlert, success, setSuccess }}>
      {children}
    </AlertContext.Provider>
  );
};

const useAlert = () => {
  return useContext(AlertContext);
};

export {
  ProviderAlert,
  useAlert,
}
