import { cn } from "lib/utils";
import React from "react";
import { Link, NavLink } from "react-router";
import { sidebarItems } from "~/constants";

// prop handle click which return void
const NavItems = ({ handleClick }: { handleClick?: () => void }) => {
  const user = {
    name: "Sudhanshu",
    email: "sudhanshus9530@gmail.com",
    imageUrl: "/assets/images/david.webp",
  };

  return (
    <section className="nav-items">
      <Link to="/" className="link-logo">
        <img src="/assets/icons/logo.svg" alt="logo" className="size-[30px]" />
        <h1>Tourvisto</h1>
      </Link>
      <div className="container">
        <nav>
          {sidebarItems.map(({ id, icon, label, href }) => (
            <NavLink to={href} key={id}>
              {({ isActive }: { isActive: boolean }) => (
                // we want to change styles depending upon isActive state
                // in tailwind we use something called cn (class names)
                <div
                  className={cn("group nav-item", {
                    "bg-primary-100 text-white!": isActive,
                  })}
                  onClick={handleClick}
                >
                  {/* group hover we need to change the brightness */}
                  <img
                    src={icon}
                    alt={label}
                    className={`group-hover: brightness-0 size-0 group-hover:invert
                        ${isActive ? "brightness-0 invert" : "text-dark-200"}`}
                  />
                  {label}
                </div>
              )}
            </NavLink>
          ))}
        </nav>
        <footer className="nav-footer">
          <img
            // ? check if user exits before accessing image url as user might be null or undefined
            // id user is null or undefined it returns undefined instead of throwing an error
            // ||(logical or fallback) if user?.imageUrl is truthy use it if falsy(undefined, null ,"",false,0) use the fallback
            // only (nullish coalescing) if we want to fallback only when the value is null or undefined
            src={user?.imageUrl || "/assets/images/david.webp"}
            alt={user?.name}
          />
          <article>
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
          </article>
          <button
            onClick={() => console.log("logout")}
            className="cursor-pointer"
          >
            <img
              src="/assets/icons/logout.svg"
              alt="logout"
              className="size-6"
            />
          </button>
        </footer>
      </div>
    </section>
  );
};

export default NavItems;
