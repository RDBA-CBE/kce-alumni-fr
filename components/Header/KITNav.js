"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { useEffect, useState } from "react";

import { menus } from "@/utils/constant.utils";
import { getUserMenus, useSetState } from "@/utils/commonFunction.utils";

const KITNav = () => {
  const [activeMenuItem, setActiveMenuItem] = useState(null);
  const pathname = usePathname();

  const isActive = (href) => pathname.startsWith(href);
  const toggleMenuItem = (item) => {
    setActiveMenuItem(activeMenuItem === item ? null : item);
  };

  const [state, setState] = useSetState({
    menuList: menus,
    userMenu: [],
  });

  useEffect(() => {
    setState({ userMenu: getUserMenus(state?.menuList) });
  }, [pathname, state.menuList]);

  return (
    <nav className="mainmenu-nav">
      <ul className="mainmenu">
        {state.userMenu?.map((menu, idx) => {
          const menuKey = menu.key || menu.label || idx;
          const hasChildren = menu.children && menu.children.length > 0;

          if (hasChildren) {
            return (
              <li
                key={idx}
                className="has-dropdown has-menu-child-item"
              >
                <Link
                  className={activeMenuItem === menuKey ? "open" : ""}
                  href="#"
                  onClick={(e) => {
                    e.preventDefault();
                    toggleMenuItem(menuKey);
                  }}
                >
                  {menu.label}
                  <i className="feather-chevron-down"></i>
                </Link>
                <ul
                  className={`submenu ${
                    activeMenuItem === menuKey ? "active d-block" : ""
                  }`}
                >
                  {menu.children.map((child, childIdx) => (
                    <li key={childIdx}>
                      <Link
                        className={isActive(child.href) ? "active" : ""}
                        href={child.href}
                      >
                        {child.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          }

          return (
            <li
              key={idx}
              className="with-megamenu has-menu-child-item position-static"
            >
              <Link
                className={activeMenuItem === menuKey ? "open" : ""}
                href={menu.href}
                onClick={() => toggleMenuItem(menuKey)}
              >
                {menu.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default KITNav;
