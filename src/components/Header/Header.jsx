import LogIn from "../AuthButtons/LogIn";
import SignUp from "../AuthButtons/SignUp";
import NavBar from "./NavBar";
import SearchBox from "./SearchBox";

function Header() {
  return (
    <div className="w-full bg-black px-16 py-4">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-8">
          <a href="#home" className="text-2xl font-bold text-white">
            Bytes
          </a>

          <div className="hidden md:block">
            <NavBar />
          </div>
        </div>

        <div className="flex items-center gap-4">
          <SearchBox />
          <LogIn />
          <SignUp />
        </div>
      </div>
    </div>
  );
}

export default Header;
