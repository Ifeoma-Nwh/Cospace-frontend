import { Link } from "react-router-dom";
import useAuthContext from "../../contexts/auth/useAuthContext";
import NavBar from "../menu/NavBar";
import AuthBar from "../auth/AuthBar";

export default function Header() {
  const authContext = useAuthContext();
  const authUser = authContext?.state.authUser;

  return (
    <header className="pt-5 sticky z-10 top-0 bg-clr-light">
      <div
        className={`flex border border-clr-dark ${authUser ? "justify-between" : ""}`}
      >
        <div className="w-2/3 flex justify-between items-center">
          <div className="w-1/4 bg-clr-accent border-r border-clr-dark">
            <Link
              to="/"
              className="w-full flex justify-center items-center px-4 py-2 font-headline text-2xl uppercase text-clr-light"
            >
              Co'Space
            </Link>
          </div>
          <NavBar classes="w-2/3 pr-16" />
        </div>
        <AuthBar authUser={authUser} />
      </div>
    </header>
  );
}
