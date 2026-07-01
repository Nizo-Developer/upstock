import { createContext, useContext, useMemo, useState } from "react";

const Context = createContext();

export default function HistoryProvider({ children }) {
  const [history, setHistory] = useState({});

  const value = useMemo(() => ({
    history, 
    setHistory,
  }), [history]);

  return ( 
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  )
}

export const useHistory = () => {
  return useContext(Context)
}