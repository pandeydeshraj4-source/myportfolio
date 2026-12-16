import { createContext, useContext } from "react";

// True once the loader has finished its exit; the hero reveal waits for it.
export const ReadyContext = createContext(false);
export const useReady = () => useContext(ReadyContext);
