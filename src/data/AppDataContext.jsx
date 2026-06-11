import { useEffect, useState } from "react";
import { AppDataContext } from "./appDataContext.js";
import { dataService } from "./dataService.js";

export function AppDataProvider({ children }) {
  const [state, setState] = useState({
    data: null,
    isLoading: true,
    error: null,
  });

  useEffect(() => {
    let isMounted = true;

    dataService
      .getAppData()
      .then((data) => {
        if (isMounted) {
          setState({ data, isLoading: false, error: null });
        }
      })
      .catch((error) => {
        if (isMounted) {
          setState({ data: null, isLoading: false, error });
        }
      });

    return () => {
      isMounted = false;
    };
  }, []);

  return <AppDataContext.Provider value={state}>{children}</AppDataContext.Provider>;
}
