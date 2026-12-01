import { createContext, useContext, useEffect, useReducer } from "react";

const STORAGE_KEY = "readingList";

const ReadingListContext = createContext(null);

const initialState = {
  items: [],
};

function reducer(state, action) {
  switch (action.type) {
    case "ADD_BOOK": {
      if (state.items.some((b) => b.id === action.payload.id)) return state;
      return { ...state, items: [...state.items, action.payload] };
    }
    case "REMOVE_BOOK":
      return {
        ...state,
        items: state.items.filter((b) => b.id !== action.payload.id),
      };
    case "CLEAR_LIST":
      return { ...state, items: [] };
    case "HYDRATE":
      return { ...state, items: action.payload || [] };
    default:
      return state;
  }
}

export function ReadingListProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) dispatch({ type: "HYDRATE", payload: JSON.parse(raw) });
    } catch (err) {
      console.warn("Failed to restore reading list:", err);
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.items));
    } catch (err) {
      console.warn("Failed to persist reading list:", err);
    }
  }, [state.items]);

  const addBook = (book) => dispatch({ type: "ADD_BOOK", payload: book });
  const removeBook = (id) => dispatch({ type: "REMOVE_BOOK", payload: { id } });
  const clearList = () => dispatch({ type: "CLEAR_LIST" });

  const mergeGuestList = (serverItems = []) => {
    const byId = new Map();
    [...serverItems, ...state.items].forEach((b) => byId.set(b.id, b));
    dispatch({ type: "HYDRATE", payload: Array.from(byId.values()) });
  };

  const value = {
    items: state.items,
    count: state.items.length,
    addBook,
    removeBook,
    clearList,
    mergeGuestList,
  };

  return (
    <ReadingListContext.Provider value={value}>
      {children}
    </ReadingListContext.Provider>
  );
}

export function useReadingList() {
  const ctx = useContext(ReadingListContext);
  if (!ctx) throw new Error("useReadingList must be used within ReadingListProvider");
  return ctx;
}

export { reducer };