import {
  Avatar,
  Button,
  Dropdown,
  DropdownDivider,
  DropdownHeader,
  DropdownItem,
  Navbar,
  NavbarBrand,
  NavbarCollapse,
  NavbarLink,
  TextInput,
  NavbarToggle,
} from "flowbite-react";
import logo from "../../../assets/CorazondeBarro.webp";
import { ShoppingCart, Search } from "lucide-react";
import { useEffect, useState } from "react";
import {
  getAuthCookie,
  clearAuthCookies,
} from "../../../infrastructure/repositories/auth/cookies";
import { cookiesConstants } from "../../../config/constants/cookies.constants";
import ProtectedComponent from "../protected/ProtectedComponent";

export default function CBNavbar() {
  const [userName, setUserName] = useState(null);
  const [userEmail, setUserEmail] = useState(null);

  useEffect(() => {
    setUserName(getAuthCookie(cookiesConstants.USER_NAME));
    setUserEmail(getAuthCookie(cookiesConstants.USER_EMAIL));
  }, []);

  return (
    <Navbar
      fluid
      className="fixed w-full z-20 top-0 start-0 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 !flex-nowrap"
    >
      <NavbarBrand href="/" className="flex items-center gap-2 shrink-0">
        <img src={logo} className="h-8 sm:h-9" alt="Corazón de Barro Logo" />
        <span className="hidden md:block text-xl font-semibold text-amber-950 dark:text-white">
          Corazón de Barro
        </span>
      </NavbarBrand>

      <div className="hidden md:flex flex-1 justify-center px-6">
        <TextInput
          type="text"
          icon={Search}
          placeholder="Buscar artesanía..."
          className="w-full max-w-md"
        />
      </div>

      <div className="flex items-center gap-3 md:order-2 shrink-0">
        {AuthComponent({ name: userName, email: userEmail })}
        <NavbarToggle />
      </div>

      <NavbarCollapse>
        <NavbarLink href="/">Inicio</NavbarLink>
        <div className="block md:hidden mt-3">
          <TextInput
            type="text"
            icon={Search}
            placeholder="Buscar artesanía..."
          />
        </div>
      </NavbarCollapse>
    </Navbar>
  );
}

function AuthComponent(user) {
  return user.name && user.email ? (
    <>
      <button
        type="button"
        className="relative text-gray-700 dark:text-gray-200 hover:text-pink-600 transition"
      >
        <ShoppingCart
          onClick={() => (window.location.href = "/cart")}
          className="h-6 w-6"
        />
      </button>

      <Dropdown
        arrowIcon={false}
        inline
        label={<Avatar alt="User settings" rounded />}
      >
        <DropdownHeader>
          <span className="block text-sm font-medium">{user.name}</span>
          <span className="block text-xs text-gray-500 truncate">
            {user.email}
          </span>
        </DropdownHeader>
        <ProtectedComponent allowedRoles={["ADMIN"]}>
          <DropdownItem href="/my-products">Catálogo</DropdownItem>
        </ProtectedComponent>
        <DropdownItem href="/my-orders">Pagos</DropdownItem>
        <ProtectedComponent allowedRoles={["ADMIN"]}>
          <DropdownItem href="/dashboard">Dashboard</DropdownItem>
        </ProtectedComponent>
        <DropdownItem>Perfil</DropdownItem>
        <DropdownItem>Configuraciones</DropdownItem>
        <DropdownDivider />
        <DropdownItem
          className="text-red-500 hover:text-red-600"
          onClick={clearAuthCookies}
        >
          Cerrar sesión
        </DropdownItem>
      </Dropdown>
    </>
  ) : (
    <Button
      size="xs"
      className="bg-amber-700 hover:bg-amber-900"
      onClick={() => (window.location.href = "/auth")}
    >
      Iniciar Sesión
    </Button>
  );
}
