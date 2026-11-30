import LoginStateProvider from "./StateLogin";
import { FavoritesProvider } from "./FavoritesContext";
import { CartProvider } from "./CartContext";

export default function Providers({ children }) {
  return (
    <LoginStateProvider>
      <FavoritesProvider>
        <CartProvider>{children}</CartProvider>
      </FavoritesProvider>
    </LoginStateProvider>
  );
}
