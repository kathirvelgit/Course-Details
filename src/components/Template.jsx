import { Outlet } from "react-router-dom";
import Header from "./Header";
import NavBar from "./NavBar";

const Template = () => {
  return (
    <>
      <Header />
      <NavBar />

      <main className="main-content">
        <Outlet />
      </main>
    </>
  );
};

export default Template;
