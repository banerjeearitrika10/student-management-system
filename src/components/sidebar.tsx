"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const menuItems = [
  {
    name: "Student List",
    path: "/students",
    icon: "🎓",
  },
  {
    name: "Department List",
    path: "/departments",
    icon: "🏢",
  },
  {
    name: "Course List",
    path: "/courses",
    icon: "📚",
  },
  {
    name: "Enrollment List",
    path: "/enrollments",
    icon: "📝",
  }
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sidebar">
      <h2 className="sidebar-title">
        <Link href={'/'}>Student Management</Link>

      </h2>

      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const isActive = pathname === item.path;

          return (
            <Link
              key={item.path}
              href={item.path}
              className={`sidebar-link ${isActive ? "active" : ""}`}
            >
              <span>{item.icon}</span>
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}