"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";

import { useAppContext } from "@/context/Context";
import { menus } from "@/utils/constant.utils";
import { getUserMenus, useSetState } from "@/utils/commonFunction.utils";

const KITMblNav = () => {
  const [activeMenuItem, setActiveMenuItem] = useState(null);
  const pathname = usePathname();
  const isActive = (href) => pathname.startsWith(href);

  const toggleMenuItem = (item) => {
    setActiveMenuItem(activeMenuItem === item ? null : item);
  };

  const { mobile, setMobile } = useAppContext();

  const [state, setState] = useSetState({
    menuList: menus,
    userMenu: [],
  });

  // set menu based on role
  useEffect(() => {
    setState({ userMenu: getUserMenus(state?.menuList) });
  }, [pathname, state.menuList]);

  return (
    <nav className="mainmenu-nav">
      <ul className="mainmenu">
        {state.userMenu.map((menu, index) => {
          const menuKey = menu.key || menu.label || index;
          const hasChildren = menu.children && menu.children.length > 0;

          if (hasChildren) {
            return (
              <li
                key={index}
                className="has-dropdown has-menu-child-item"
              >
                <Link
                  href="#"
                  className={`${activeMenuItem === menuKey ? "open" : ""}`}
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
                      <Link href={child.href}>{child.label}</Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          }

          return (
            <li key={index}>
              <Link
                href={menu.href || "#"}
                className={`${activeMenuItem === menuKey ? "open" : ""}`}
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

export default KITMblNav;
