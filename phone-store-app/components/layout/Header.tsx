"use client";

import { useState } from "react";
import {
  ShoppingCart,
  Search,
  Menu,
  Smartphone,
  UserRound,
  X,
} from "lucide-react";

import { Button, Badge, Drawer, Input } from "antd";
import Link from "next/link";

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="header">
        <div className="header-container">
          <Link href="/" className="logo">
            <Smartphone size={27} />
            Phone<span>Hub</span>
          </Link>

          <nav className="desktop-nav">
            <Link href="/">Home</Link>
            <Link href="/products">All Phones</Link>
            <Link href="/products?brand=Apple">Apple</Link>
            <Link href="/products?brand=Samsung">Samsung</Link>
            <Link href="/products?brand=OnePlus">OnePlus</Link>
          </nav>

          <div className="header-actions">
            <Input
              className="header-search"
              placeholder="Search phones..."
              prefix={<Search size={17} />}
            />

            <Link href="/cart">
              <Badge count={0} size="small">
                <ShoppingCart size={23} />
              </Badge>
            </Link>

            <UserRound size={23} className="user-icon" />

            <Button
              type="text"
              className="mobile-menu"
              icon={<Menu size={24} />}
              onClick={() => setOpen(true)}
            />
          </div>
        </div>
      </header>

      <Drawer
        title="PhoneHub"
        placement="right"
        open={open}
        onClose={() => setOpen(false)}
        closeIcon={<X size={20} />}
      >
        <div className="mobile-links">
          <Link href="/" onClick={() => setOpen(false)}>
            Home
          </Link>
          <Link href="/products" onClick={() => setOpen(false)}>
            All Phones
          </Link>
          <Link href="/products?brand=Apple" onClick={() => setOpen(false)}>
            Apple
          </Link>
          <Link href="/products?brand=Samsung" onClick={() => setOpen(false)}>
            Samsung
          </Link>
          <Link href="/products?brand=OnePlus" onClick={() => setOpen(false)}>
            OnePlus
          </Link>
          <Link href="/cart" onClick={() => setOpen(false)}>
            My Cart
          </Link>
        </div>
      </Drawer>
    </>
  );
}
