import { createContext, useContext, useMemo, useState } from "react";

const Context = createContext();

export default function ProductProvider({ children }) {
  const [product, setProduct] = useState({});

  const value = useMemo(() => ({
    product, 
    setProduct,
  }), [product]);

  return ( 
    <Context.Provider value={value}>
      {children}
    </Context.Provider>
  )
}

export const useProduct = () => {
  return useContext(Context)
}