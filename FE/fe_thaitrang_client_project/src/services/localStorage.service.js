/* eslint-disable no-console */
export const loadFromLocalStorage = () => {
  try {
    const data = localStorage.getItem("carts");
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error("Failed to load from localStorage:", error);
    return [];
  }
};

export const saveToLocalStorage = (data) => {
  try {
    localStorage.setItem("carts", JSON.stringify(data));
  } catch (error) {
    console.error("Failed to save to localStorage:", error);
  }
};
