import { createContext, useContext, useState, useEffect } from "react";

const ErrorContext = createContext();

export function ErrorProvider({ children }) {
  const [error, setError] = useState(null);

  useEffect(() => {
    const handler = (event) => {
      setError(event.detail);
      setTimeout(() => setError(null), 4000);
    };

    window.addEventListener("global-error", handler);

    return () => {
      window.removeEventListener("global-error", handler);
    };
  }, []);

  return (
    <ErrorContext.Provider value={{}}>
      {children}

      {error && (
        <div className="fixed top-5 right-5 bg-red-500 text-white px-6 py-3 rounded shadow-lg z-50">
          {error}
        </div>
      )}
    </ErrorContext.Provider>
  );
}

export const useError = () => useContext(ErrorContext);
