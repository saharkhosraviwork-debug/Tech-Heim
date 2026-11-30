import { createContext, useContext, useState } from "react";

const LoginStateContext = createContext(null);

export default function LoginStateProvider({ children }) {
  // نگه داشتن اطلاعت کاربرفعلی
  const [user, setUser] = useState(() => {
    const saveUser = localStorage.getItem("user");
    return saveUser ? JSON.parse(saveUser) : null;
  });

  //   ورود کاربر
  function login(userData) {
    setUser(userData);
    localStorage.setItem("user", JSON.stringify(userData));
  }

  //   اپدیت اطلاعات
  function updateUser(newData) {
    const updatedUser = {
      ...user,
      ...newData,
    };

    setUser(updatedUser);
    localStorage.setItem("user", JSON.stringify(updatedUser));
  }

  //   خروج کاربر
  function logOut() {
    setUser(null);
    localStorage.removeItem("user");
  }

  return (
    <LoginStateContext.Provider
      value={{
        user,
        isLogin: user !== null,
        login,
        updateUser,
        logOut,
      }}
    >
      {children}
    </LoginStateContext.Provider>
  );
}
export function useLoginState() {
  const context = useContext(LoginStateContext);

  if (!context) {
    throw new Error("useLoginState must be used inside LoginStateProvider");
  }

  return context;
}
