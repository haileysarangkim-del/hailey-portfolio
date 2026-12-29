"use client";

import { Nav, Navbar } from "react-bootstrap";
import NavSwirl from "@/components/NavSwirl";

const links = [
  { href: "#projects", label: "my work" },
  { href: "#about", label: "about" },
  { href: "#certie", label: "certie" },
  { href: "/resume.pdf", label: "resume" },
];

export default function NavBar() {
  return (
    <Navbar expand="md" className="site-nav align-items-start">
      <Navbar.Brand href="#home" aria-label="Home" className="p-0 m-0">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <span className="logo-star" role="img" aria-label="hk" />
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="main-nav" />
      <Navbar.Collapse id="main-nav">
        <Nav className="ms-auto">
          {links.map((l) => (
            <Nav.Link
              key={l.href}
              href={l.href}
              {...(l.href.startsWith("#") ? {} : { target: "_blank", rel: "noreferrer" })}
            >
              <NavSwirl />
              {l.label}
            </Nav.Link>
          ))}
        </Nav>
      </Navbar.Collapse>
    </Navbar>
  );
}
