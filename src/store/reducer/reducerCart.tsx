type Action = {
  type: string;
  payload?: any;
};

const loadCartFromLocalStorage = () => {
  try {
    const data = localStorage.getItem("cart");
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
};

const saveCartToLocalStorage = (cart: any[]) => {
  localStorage.setItem("cart", JSON.stringify(cart));
};

const initialState = {
  cart: loadCartFromLocalStorage(),
};

export const reducerCart = (state = initialState, action: Action) => {
  switch (action.type) {
    case "ADD": {
      const existingItem = state.cart.find((i: any) => i.id === action.payload.id);
      let newCart;

      if (existingItem) {
        const newQuantity = Math.min(
          existingItem.quantity + action.payload.quantity,
          existingItem.stock // không vượt quá tồn kho
        );
        newCart = state.cart.map((i: any) =>
          i.id === existingItem.id ? { ...i, quantity: newQuantity } : i
        );
      } else {
        newCart = [
          ...state.cart,
          {
            ...action.payload,
            quantity: Math.min(action.payload.quantity, action.payload.stock),
          },
        ];
      }

      saveCartToLocalStorage(newCart);
      return { ...state, cart: newCart };
    }

    case "CHANGE_QUANTITY": {
      const newCart = state.cart.map((item: any) => {
        if (item.id === action.payload.id) {
          const newQuantity = Math.max(
            1, 
            Math.min(action.payload.quantity, item.stock) 
          );
          return { ...item, quantity: newQuantity };
        }
        return item;
      });

      saveCartToLocalStorage(newCart);
      return { ...state, cart: newCart };
    }

    case "DELETE": {
      const newCart = state.cart.filter((item: any) => item.id !== action.payload.id);
      saveCartToLocalStorage(newCart);
      return { ...state, cart: newCart };
    }

    default:
      return state;
  }
};
