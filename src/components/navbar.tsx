"use client"

import { useTheme } from "next-themes"
import { usePathname } from "next/navigation"
import Link from "next/link"
import { Moon, Sun, Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"

function ThemeToggle() {
  const { setTheme, resolvedTheme } = useTheme()

  const toggleTheme = () => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark")
  }

  const label =
    resolvedTheme === "dark"
      ? "Cambiar a modo claro"
      : "Cambiar a modo oscuro"

  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={label}
      onClick={toggleTheme}
      suppressHydrationWarning
    >
      <Sun className="size-4 dark:hidden" />
      <Moon className="size-4 hidden dark:block text-primary" />
    </Button>
  )
}

const navLinks = [
  { label: "Inicio", href: "/" },
  { label: "Servicios", href: "/servicios" },
  { label: "Localidades", href: "/localidades" },
] as const;

function NavLinks({ onSheetClose }: {
  onSheetClose?: () => void;
}) {
  const pathname = usePathname()

  return (
    <nav aria-label="Navegación principal">
      <ul className="flex items-center gap-1" role="list">
        {navLinks.map((link) => {
          const isActive = pathname === link.href

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                onClick={onSheetClose}
                className={`px-3 py-2 rounded-md text-sm font-medium transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                  isActive ? "text-primary" : "text-muted-foreground"
                }`}
                aria-current={isActive ? "page" : undefined}
              >
                {link.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  );
}

export function Navbar() {
  const closeSheet = () => {
    document.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape" }));
  }

  return (
    <>
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:p-3 focus:text-primary-foreground"
      >
        Saltar al contenido principal
      </a>
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/80 backdrop-blur-lg supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo */}
        <Link
          href="/"
          className="flex items-center gap-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-md"
          aria-label="EMBES - Ir al inicio"
        >
          <span className="text-xl font-bold tracking-tight">
            <span className="text-primary">EMBES</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-2">
          <NavLinks />
        </div>

        {/* Actions */}
        <div className="flex items-center gap-1">
          <ThemeToggle />

          {/* Mobile menu */}
          <Sheet>
            <SheetTrigger asChild>
              <Button
                variant="ghost"
                size="icon"
                className="md:hidden"
                aria-label="Abrir menú de navegación"
              >
                <Menu className="size-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 pt-12">
              <NavLinks onSheetClose={closeSheet} />
            </SheetContent>
          </Sheet>
        </div>
      </div>
      </header>
    </>
  );
}
