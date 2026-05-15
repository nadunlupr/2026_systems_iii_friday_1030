import { useReducer, createContext, useContext } from "react";
import { initialState, reducer } from "./reducer";

const StoreContext = createContext();

export default function StoreProvider({children}) {
    const [store, dispatch] = useReducer(reducer, initialState);
    return(
        // here's where we had the error. I had stupidly used the object 
        // as StoreProvider, not StoreContext
        <StoreContext.Provider value={[store, dispatch]} >
            {children}
        </StoreContext.Provider>
    )
}

export function useStore() {
    const store = useContext(StoreContext);
    if(!store) {
        throw new Error("Store is not available");
    }
    return store;
}