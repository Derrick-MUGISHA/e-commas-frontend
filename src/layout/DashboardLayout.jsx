import { NavLink } from "react-router-dom";

import UserLayout from "./UserLayout";
import Container from "../components/ui/Container";
import { dashboardLinks } from "../data/dashboard";
import { useMe } from "../hooks/useAuth";

// Store layout with a sidebar for seller and admin pages.
export default function DashboardLayout({ children }) {
  const { data: user } = useMe();
  const links = dashboardLinks.filter((item) => item.roles.includes(user?.role));

  const getLinkClass = ({ isActive }) => `
    flex shrink-0 items-center gap-3 rounded-xl border px-4 py-3
    text-sm font-medium transition-all duration-300
    ${isActive
      ? "border-green-300/50 bg-green-400/20 text-green-800 shadow-inner"
      : "border-transparent text-emerald-900 hover:bg-green-100/70 hover:text-green-600"
    }
  `;

  return (
    <UserLayout>
      <Container className="grid items-start gap-6 lg:grid-cols-[15rem_1fr]">
        <aside className="
          rounded-3xl border border-green-200/60 bg-white/75 p-3
          shadow-sm backdrop-blur-2xl lg:sticky lg:top-40
        ">
          <p className="hidden px-4 pb-2 pt-1 text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600/70 lg:block">
            {user?.role === "ADMIN" ? "Admin" : "My shop"}
          </p>

          <nav aria-label="Dashboard">
            <ul className="flex gap-1 overflow-x-auto lg:flex-col">
              {links.map((item) => {
                const Icon = item.icon;

                return (
                  <li key={item.link}>
                    <NavLink to={item.link} end={item.link === "/dashboard"} className={getLinkClass}>
                      <Icon size={18} strokeWidth={1.8} />
                      {item.name}
                    </NavLink>
                  </li>
                );
              })}
            </ul>
          </nav>
        </aside>

        <div className="min-w-0">
          {children}
        </div>
      </Container>
    </UserLayout>
  );
}
