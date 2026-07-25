import { NavLink } from "react-router-dom";
import Logo from "../../../assets/images/logo.png";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen static">
      <img src={Logo} alt="Finsight logo image" width={200} height={200} />
      <div className="flex flex-col">
        <NavLink to="/dashboard">Dashboard</NavLink>
        <NavLink to="/accounts">Accounts</NavLink>
        <NavLink to="/transactions">Transactions</NavLink>
      </div>
    </div>
  );
};

export default Sidebar;
