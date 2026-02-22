import { Outlet } from "react-router-dom";
import ProgressBar from "./progressbar";

function Layout() {
  return (
    <div>
      <ProgressBar />
      <Outlet />
    </div>
  );
}

export default Layout;