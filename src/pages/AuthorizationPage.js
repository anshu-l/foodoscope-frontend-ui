import { faBarsStaggered } from "@fortawesome/free-solid-svg-icons";

export default function AuthorizationPage({ children }) {
  return (
    <div className="flex justify-center items-center w-screen h-screen bg-signup bg-cover bg-center">
      <div className="flex justify-center items-center w-screen h-screen backdrop-blur-sm">
        {children}
      </div>
    </div>
  );
}
