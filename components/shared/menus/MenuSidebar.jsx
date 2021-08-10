import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";
import { useDispatch } from "react-redux";
import { logOut } from "~/store/auth/action";
import { Button } from "antd";

const MenuSidebar = () => {
  const router = useRouter();
  const dispatch = useDispatch();

  const menuItems = [
    // {
    //     text: 'Dashboard',
    //     url: '/',
    //     icon: 'icon-home',
    // },
    {
      text: "Products",
      url: "/products",
      icon: "icon-database",
    },
    {
      text: "Orders",
      url: "/orders",
      icon: "icon-bag2",
    },
    // {
    // 	text: "Customers",
    // 	url: "/customers",
    // 	icon: "icon-users2",
    // },
    // {
    // 	text: "Categories",
    // 	url: "/categories",
    // 	icon: "icon-users2",
    // },
    {
      text: "Settings",
      url: "/settings",
      icon: "icon-cog",
    },
    {
      text: "Logout",
      action: (e) => {
        console.log("E", e);
        e.preventDefault();
        dispatch(logOut());
      },
      icon: "icon-cog",
    },
  ];

  return (
    <ul className="menu">
      {menuItems.map((item, index) => (
        <li key={index} className={router.pathname === item.url ? "active" : ""}>
          {item.url ? (
            <Link href={item.url}>
              <a>
                <i className={item.icon}></i>
                {item.text}
              </a>
            </Link>
          ) : (
            <a onClick={item.action}>
              <i className={item.icon}></i>
              {item.text}
            </a>
          )}
        </li>
      ))}
    </ul>
  );
};

export default MenuSidebar;
