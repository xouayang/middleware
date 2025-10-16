// "use client";
// import React, { useState } from "react";
// import {
//   Navbar,
//   NavbarBrand,
//   NavbarContent,
//   NavbarItem,
//   NavbarMenuToggle,
//   NavbarMenu,
//   NavbarMenuItem,
//   Link,
//   Button,
// } from "@heroui/react";
// import { FiMenu, FiX } from "react-icons/fi";
// import SignUpComponent from "../components/SignUpComponent";
// import SignInComponent from "../components/SignInComponent";

// export const AcmeLogo = () => {
//   return (
//     <svg fill="none" height="36" viewBox="0 0 32 32" width="36">
//       <path
//         clipRule="evenodd"
//         d="M17.6482 10.1305L15.8785 7.02583L7.02979 22.5499H10.5278L17.6482 10.1305ZM19.8798 14.0457L18.11 17.1983L19.394 19.4511H16.8453L15.1056 22.5499H24.7272L19.8798 14.0457Z"
//         fill="currentColor"
//         fillRule="evenodd"
//       />
//     </svg>
//   );
// };

// export default function App() {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);
//   const [openSignUp, setOpenSignUp] = useState(false);
//   const [openSignIn, setOpenSignIn] = useState(false);
//   const menuItems = ["Features", "Customers", "Activity", "Login"];
//   const open_signUp = () => {
//     setOpenSignUp(true);
//   };
//   const open_signIn = () => {
//     setOpenSignIn(true);
//   };
//   return (
//     <>
//       <Navbar onMenuOpenChange={setIsMenuOpen}>
//         <NavbarContent>
//           <NavbarMenuToggle
//             aria-label={isMenuOpen ? "Close menu" : "Open menu"}
//             className="sm:hidden"
//             icon={isMenuOpen ? <FiX /> : <FiMenu />}
//           />
//           <NavbarBrand>
//             <AcmeLogo />
//             <p className="font-bold text-inherit">ACME</p>
//           </NavbarBrand>
//         </NavbarContent>

//         <NavbarContent className="hidden sm:flex gap-4" justify="center">
//           <NavbarItem>
//             <Link color="foreground" href="#">
//               Features
//             </Link>
//           </NavbarItem>
//           <NavbarItem isActive>
//             <Link aria-current="page" href="#">
//               Customers
//             </Link>
//           </NavbarItem>
//           <NavbarItem>
//             <Link color="foreground" href="#">
//               Integrations
//             </Link>
//           </NavbarItem>
//         </NavbarContent>
//         <NavbarContent justify="end">
//           <NavbarItem className="hidden lg:flex">
//             <Link onPress={open_signIn}>Login</Link>
//           </NavbarItem>
//           <NavbarItem>
//             <Button
//               onPress={open_signUp}
//               color="primary"
//               href="#"
//               variant="flat"
//             >
//               Sign Up
//             </Button>
//           </NavbarItem>
//         </NavbarContent>
//         <NavbarMenu>
//           {menuItems.map((item, index) => (
//             <NavbarMenuItem key={`${item}-${index}`}>
//               <Link
//                 className="w-full"
//                 color={
//                   index === 2
//                     ? "primary"
//                     : index === menuItems.length - 1
//                     ? "danger"
//                     : "foreground"
//                 }
//                 href="#"
//                 size="lg"
//               >
//                 {item}
//               </Link>
//             </NavbarMenuItem>
//           ))}
//         </NavbarMenu>
//       </Navbar>
//       <SignUpComponent
//         isOpen={openSignUp}
//         onClose={() => setOpenSignUp(false)}
//       />
//       <SignInComponent
//         isOpen={openSignIn}
//         onClose={() => setOpenSignIn(false)}
//       />
//     </>
//   );
// }
// components/NextAdminSidebar.jsx
// 'use client';

// import { useState, useEffect } from 'react';
// import {
//   Bars3Icon,
//   XMarkIcon,
//   CalendarDaysIcon,
//   UserCircleIcon,
//   TableCellsIcon,
//   DocumentTextIcon,
//   HomeIcon,
//   ShoppingCartIcon
// } from '@heroicons/react/24/outline';

// const NextAdminSidebar = () => {
//   const [isMobile, setIsMobile] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);

//   useEffect(() => {
//     const checkIsMobile = () => {
//       setIsMobile(window.innerWidth < 768);
//     };

//     checkIsMobile();
//     window.addEventListener('resize', checkIsMobile);

//     return () => {
//       window.removeEventListener('resize', checkIsMobile);
//     };
//   }, []);

//   const menuItems = [
//     { id: 1, name: 'Dashboard', icon: HomeIcon, subItems: ['eCommerce'] },
//     { id: 2, name: 'Calendar', icon: CalendarDaysIcon },
//     { id: 3, name: 'Profile', icon: UserCircleIcon },
//     { id: 4, name: 'Forms', icon: DocumentTextIcon },
//     { id: 5, name: 'Tables', icon: TableCellsIcon },
//     { id: 6, name: 'Pages', icon: DocumentTextIcon },
//   ];

//   const toggleSidebar = () => {
//     setSidebarOpen(!sidebarOpen);
//   };

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Mobile menu button */}
//       {isMobile && (
//         <button
//           onClick={toggleSidebar}
//           className="fixed top-4 left-4 z-50 p-2 rounded-md bg-blue-600 text-white"
//         >
//           {sidebarOpen ? (
//             <XMarkIcon className="h-6 w-6" />
//           ) : (
//             <Bars3Icon className="h-6 w-6" />
//           )}
//         </button>
//       )}

//       {/* Overlay for mobile */}
//       {isMobile && sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-40"
//           onClick={toggleSidebar}
//         ></div>
//       )}

//       {/* Sidebar */}
//       <div
//         className={`bg-white shadow-lg z-40 transition-all duration-300 ease-in-out
//           ${isMobile
//             ? `fixed top-0 left-0 h-full w-64 transform ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`
//             : 'w-64 relative'
//           }`}
//       >
//         <div className="p-4 border-b border-gray-200">
//           <h1 className="text-xl font-bold text-gray-800">HR SYSTEM</h1>
//         </div>

//         <nav className="p-4 overflow-y-auto h-full">
//           <div className="mb-6">
//             <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
//               MAIN MENU
//             </h2>
//             <ul className="space-y-1">
//               {menuItems.map((item) => (
//                 <li key={item.id}>
//                   {item.name === 'Dashboard' ? (
//                     <div className="mb-2">
//                       <div className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-blue-50 group">
//                         <item.icon className="h-5 w-5 mr-3" />
//                         <span className="font-medium">{item.name}</span>
//                       </div>
//                       {item.subItems && (
//                         <ul className="ml-9 mt-1">
//                           {item.subItems.map((subItem, index) => (
//                             <li key={index} className="flex items-center p-2 text-gray-600 rounded-lg hover:bg-blue-50 group">
//                               <ShoppingCartIcon className="h-4 w-4 mr-2" />
//                               <span className="text-sm">{subItem}</span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   ) : (
//                     <a
//                       href="#"
//                       className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-blue-50 group"
//                     >
//                       <item.icon className="h-5 w-5 mr-3" />
//                       <span className="font-medium">{item.name}</span>
//                     </a>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </div>
//         </nav>
//       </div>

//       {/* Main content */}
//       <div className="flex-1 p-6 overflow-auto">
//         <h2 className="text-2xl font-bold mb-6">Dashboard</h2>
//         <div className="bg-white p-6 rounded-lg shadow">
//           <p className="text-gray-600">
//             Welcome to NextAdmin. Select an option from the sidebar to get started.
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default NextAdminSidebar;
// "use client";

// import { useState, useEffect } from "react";
// import {
//   Bars3Icon,
//   XMarkIcon,
//   CalendarDaysIcon,
//   UserCircleIcon,
//   TableCellsIcon,
//   DocumentTextIcon,
//   HomeIcon,
//   ShoppingCartIcon,
//   BellIcon,
//   MagnifyingGlassIcon,
// } from "@heroicons/react/24/outline";
// import { Avatar, Link } from "@heroui/react";
// import AdminPage from "../admin/page";
// import Profile from "../admin/profile";

// const NextAdminSidebar= () => {
//   const [isMobile, setIsMobile] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [activePage, setActivePage] = useState("Dashboard");

//   useEffect(() => {
//     const checkIsMobile = () => setIsMobile(window.innerWidth < 768);
//     checkIsMobile();
//     window.addEventListener("resize", checkIsMobile);
//     return () => window.removeEventListener("resize", checkIsMobile);
//   }, []);

//   const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

//   const handleMenuClick = (name: string) => {
//     setActivePage(name);
//     if (isMobile) setSidebarOpen(false); // close sidebar on mobile after click
//   };

//   const renderPage = () => {
//     switch (activePage) {
//       case "Profile":
//         return <Profile />;
//       case "Forms":
//         return <div>Forms Content</div>;
//       case "Tables":
//         return <div>Tables Content</div>;
//       default:
//         return <AdminPage />;
//     }
//   };

//   const menuItems = [
//     { id: 1, name: "Dashboard", icon: HomeIcon, subItems: ["eCommerce"] },
//     { id: 2, name: "Calendar", icon: CalendarDaysIcon },
//     { id: 3, name: "Profile", icon: UserCircleIcon,url:"/admin/profile" },
//     { id: 4, name: "Forms", icon: DocumentTextIcon },
//     { id: 5, name: "Tables", icon: TableCellsIcon },
//     { id: 6, name: "Pages", icon: DocumentTextIcon },
//   ];

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Mobile menu button */}
//       {isMobile && (
//         <button
//           onClick={toggleSidebar}
//           className="fixed top-4 left-4 z-50 p-2 rounded-md bg-blue-600 text-white"
//         >
//           {sidebarOpen ? (
//             <XMarkIcon className="h-6 w-6" />
//           ) : (
//             <Bars3Icon className="h-6 w-6" />
//           )}
//         </button>
//       )}

//       {/* Overlay for mobile */}
//       {isMobile && sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-40"
//           onClick={toggleSidebar}
//         ></div>
//       )}

//       {/* Sidebar */}
//       <div
//         className={`bg-white shadow-lg z-50 transition-transform duration-300 ease-in-out
//           ${
//             isMobile
//               ? `fixed top-0 left-0 h-full w-64 transform ${
//                   sidebarOpen ? "translate-x-0" : "-translate-x-full"
//                 }`
//               : "fixed top-0 left-0 h-screen w-64"
//           }`}
//       >
//         <div className="p-4 border-b border-gray-200">
//           <h1 className="text-xl font-bold text-gray-800">HR SYSTEM</h1>
//         </div>

//         <nav className="p-4 overflow-y-auto h-full">
//           <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
//             MAIN MENU
//           </h2>
//           <ul className="space-y-1">
//             {menuItems.map((item) => (
//               <li key={item.id}>
//                 {item.name === "Dashboard" ? (
//                   <div className="mb-2">
//                     <div className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-blue-50 group">
//                       <item.icon className="h-5 w-5 mr-3" />
//                       <span className="font-medium">{item.name}</span>
//                     </div>
//                     {item.subItems && (
//                       <ul className="ml-9 mt-1">
//                         {item.subItems.map((subItem, index) => (
//                           <li
//                             key={index}
//                             className="flex items-center p-2 text-gray-600 rounded-lg hover:bg-blue-50 group"
//                           >
//                             <ShoppingCartIcon className="h-4 w-4 mr-2" />
//                             <span className="text-sm">{subItem}</span>
//                           </li>
//                         ))}
//                       </ul>
//                     )}
//                   </div>
//                 ) : (
//                   <Link
//                     onClick={() => setActivePage(item.name)}
//                     className={`flex items-center p-2 text-gray-700 rounded-lg hover:bg-blue-50 group ${
//                       activePage === item.name ? "bg-blue-100" : ""
//                     }`}
//                   >
//                     <item.icon className="h-5 w-5 mr-3" />
//                     <span className="font-medium">{item.name}</span>
//                   </Link>
//                 )}
//               </li>
//             ))}
//           </ul>
//         </nav>
//       </div>

//       {/* Main content */}
//       <div
//         className={`flex-1 flex flex-col overflow-auto ${
//           isMobile ? "" : "ml-64"
//         }`}
//       >
//         {/* Header */}
//         <header
//           className={`fixed top-0 ${
//             isMobile ? "left-0 right-0" : "left-64 right-0"
//           } z-30 flex items-center justify-between px-6 py-4 bg-white border-b shadow-sm h-16`}
//         >
//           <div>
//             <h2 className="text-xl font-bold">{activePage}</h2>
//             <p className="text-sm text-gray-500">
//               Next.js Admin Dashboard Solution
//             </p>
//           </div>

//           {/* Center: Search */}
//           <div className="flex-1 max-w-lg mx-6">
//             <div className="relative">
//               <MagnifyingGlassIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
//               <input
//                 type="text"
//                 placeholder="Search"
//                 className="w-full pl-10 pr-4 py-2 rounded-full bg-gray-100 focus:outline-none focus:ring-2 focus:ring-blue-500"
//               />
//             </div>
//           </div>

//           {/* Right: Actions */}
//           <div className="flex items-center space-x-4">
//             <button className="relative p-2 rounded-full bg-gray-100 hover:bg-gray-200">
//               <BellIcon className="h-5 w-5" />
//               <span className="absolute top-1 right-1 block h-2 w-2 bg-red-500 rounded-full"></span>
//             </button>
//             <div className="flex items-center space-x-2 cursor-pointer">
//               <Avatar isBordered name="xoua" color="primary" />
//             </div>
//           </div>
//         </header>

//         {/* Page content */}
//         <main className="flex-1 p-6 mt-16">
//           <div className="bg-white p-6 rounded-lg shadow">
//             {renderPage()}
//           </div>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default NextAdminSidebar;
// "use client";

// import { useState, useEffect } from "react";
// import {
//   Bars3Icon,
//   XMarkIcon,
//   CalendarDaysIcon,
//   UserCircleIcon,
//   TableCellsIcon,
//   DocumentTextIcon,
//   HomeIcon,
//   ShoppingCartIcon,
//   BellIcon,
//   MagnifyingGlassIcon,
// } from "@heroicons/react/24/outline";
// import {
//   Avatar,
//   Link,
//   Navbar,
//   NavbarContent,
//   NavbarMenu,
//   NavbarMenuItem,
//   NavbarMenuToggle,
//   Input,
//   Button,
//   Card,
//   CardBody,
//   Dropdown,
//   DropdownTrigger,
//   DropdownMenu,
//   DropdownItem,
//   Badge,
//   Divider,
// } from "@heroui/react";
// import AdminPage from "../admin/page";
// import Profile from "../admin/profile";

// const NextAdminSidebar = () => {
//   const [isMobile, setIsMobile] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [activePage, setActivePage] = useState("Dashboard");

//   useEffect(() => {
//     const checkIsMobile = () => setIsMobile(window.innerWidth < 768);
//     checkIsMobile();
//     window.addEventListener("resize", checkIsMobile);
//     return () => window.removeEventListener("resize", checkIsMobile);
//   }, []);

//   const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

//   const handleMenuClick = (name: string) => {
//     setActivePage(name);
//     if (isMobile) setSidebarOpen(false);
//   };

//   const renderPage = () => {
//     switch (activePage) {
//       case "Profile":
//         return <Profile />;
//       case "Forms":
//         return <div>Forms Content</div>;
//       case "Tables":
//         return <div>Tables Content</div>;
//       default:
//         return <AdminPage />;
//     }
//   };

//   const menuItems = [
//     { id: 1, name: "Dashboard", icon: HomeIcon, subItems: ["eCommerce"] },
//     { id: 2, name: "Calendar", icon: CalendarDaysIcon },
//     { id: 3, name: "Profile", icon: UserCircleIcon, url: "/admin/profile" },
//     { id: 4, name: "Forms", icon: DocumentTextIcon },
//     { id: 5, name: "Tables", icon: TableCellsIcon },
//     { id: 6, name: "Pages", icon: DocumentTextIcon },
//   ];

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Mobile menu button */}
//       {isMobile && (
//         <Button
//           isIconOnly
//           onClick={toggleSidebar}
//           className="fixed top-4 left-4 z-50 bg-blue-600 text-white"
//         >
//           {sidebarOpen ? (
//             <XMarkIcon className="h-6 w-6" />
//           ) : (
//             <Bars3Icon className="h-6 w-6" />
//           )}
//         </Button>
//       )}

//       {/* Overlay for mobile */}
//       {isMobile && sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-40"
//           onClick={toggleSidebar}
//         ></div>
//       )}

//       {/* Sidebar */}
//       <Card
//         className={`bg-white shadow-lg z-50 transition-transform duration-300 ease-in-out
//           ${
//             isMobile
//               ? `fixed top-0 left-0 h-full w-64 transform ${
//                   sidebarOpen ? "translate-x-0" : "-translate-x-full"
//                 }`
//               : "fixed top-0 left-0 h-screen w-64"
//           }`}
//       >
//         <CardBody className="p-0 overflow-hidden">
//           <div className="p-4 border-b border-gray-200">
//             <h1 className="text-xl font-bold text-gray-800">HR SYSTEM</h1>
//           </div>

//           <nav className="p-4 overflow-y-auto h-full">
//             <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">
//               MAIN MENU
//             </h2>
//             <ul className="space-y-1">
//               {menuItems.map((item) => (
//                 <li key={item.id}>
//                   {item.name === "Dashboard" ? (
//                     <div className="mb-2">
//                       <div className="flex items-center p-2 text-gray-700 rounded-lg hover:bg-blue-50 group">
//                         <item.icon className="h-5 w-5 mr-3" />
//                         <span className="font-medium">{item.name}</span>
//                       </div>
//                       {item.subItems && (
//                         <ul className="ml-9 mt-1">
//                           {item.subItems.map((subItem, index) => (
//                             <li
//                               key={index}
//                               className="flex items-center p-2 text-gray-600 rounded-lg hover:bg-blue-50 group"
//                             >
//                               <ShoppingCartIcon className="h-4 w-4 mr-2" />
//                               <span className="text-sm">{subItem}</span>
//                             </li>
//                           ))}
//                         </ul>
//                       )}
//                     </div>
//                   ) : (
//                     <Link
//                       onClick={() => handleMenuClick(item.name)}
//                       className={`flex items-center p-2 text-gray-700 rounded-lg hover:bg-blue-50 group ${
//                         activePage === item.name ? "bg-blue-100" : ""
//                       }`}
//                     >
//                       <item.icon className="h-5 w-5 mr-3" />
//                       <span className="font-medium">{item.name}</span>
//                     </Link>
//                   )}
//                 </li>
//               ))}
//             </ul>
//           </nav>
//         </CardBody>
//       </Card>

//       {/* Main content */}
//       <div
//         className={`flex-1 flex flex-col overflow-auto ${
//           isMobile ? "" : "ml-64"
//         }`}
//       >
//         {/* Header */}
//         <Navbar
//           className={`fixed top-0 ${
//             isMobile ? "left-0 right-0" : "left-64 right-0"
//           } z-30 bg-white border-b shadow-sm h-16`}
//         >
//           <NavbarContent justify="start" className="flex-grow-0">
//             <div>
//               <h2 className="text-xl font-bold">{activePage}</h2>
//               <p className="text-sm text-gray-500">
//                 Next.js Admin Dashboard Solution
//               </p>
//             </div>
//           </NavbarContent>

//           <NavbarContent as="div" className="flex-1 max-w-lg mx-6" justify="center">
//             <Input
//               classNames={{
//                 base: "max-w-full h-10",
//                 mainWrapper: "h-full",
//                 input: "text-small",
//                 inputWrapper: "h-full font-normal text-default-500 bg-default-400/20 dark:bg-default-500/20",
//               }}
//               placeholder="Search"
//               size="sm"
//               startContent={<MagnifyingGlassIcon className="h-5 w-5" />}
//               type="search"
//             />
//           </NavbarContent>

//           <NavbarContent justify="end">
//             <Button isIconOnly variant="light">
//               <Badge color="danger" content="" shape="circle" placement="top-right">
//                 <BellIcon className="h-5 w-5" />
//               </Badge>
//             </Button>
//             <Dropdown placement="bottom-end">
//               <DropdownTrigger>
//                 <Button variant="light" isIconOnly>
//                   <Avatar isBordered name="xoua" color="primary" size="sm" />
//                 </Button>
//               </DropdownTrigger>
//               <DropdownMenu aria-label="Profile Actions" variant="flat">
//                 <DropdownItem key="profile" className="h-14 gap-2">
//                   <p className="font-semibold">Signed in as</p>
//                   <p className="font-semibold">zoey@example.com</p>
//                 </DropdownItem>
//                 <DropdownItem key="settings">My Settings</DropdownItem>
//                 <DropdownItem key="team_settings">Team Settings</DropdownItem>
//                 <DropdownItem key="analytics">Analytics</DropdownItem>
//                 <DropdownItem key="system">System</DropdownItem>
//                 <DropdownItem key="configurations">Configurations</DropdownItem>
//                 <DropdownItem key="help_and_feedback">Help & Feedback</DropdownItem>
//                 <DropdownItem key="logout" color="danger">
//                   Log Out
//                 </DropdownItem>
//               </DropdownMenu>
//             </Dropdown>
//           </NavbarContent>
//         </Navbar>

//         {/* Page content */}
//         <main className="flex-1 p-6 mt-16">
//           <Card>
//             <CardBody>{renderPage()}</CardBody>
//           </Card>
//         </main>
//       </div>
//     </div>
//   );
// };

// export default NextAdminSidebar;

// "use client";

// import { useState, useEffect } from "react";
// import {
//   HomeIcon,
//   CalendarDaysIcon,
//   UserCircleIcon,
//   DocumentTextIcon,
//   TableCellsIcon,
//   EllipsisHorizontalIcon,
//   ChartBarIcon,
//   Squares2X2Icon,
//   BellIcon,
//   MagnifyingGlassIcon,
//   ChevronDownIcon,
//   XMarkIcon,
//   Bars3Icon,
// } from "@heroicons/react/24/outline";
// import {
//   Avatar,
//   Navbar,
//   NavbarContent,
//   Input,
//   Button,
//   Card,
//   CardBody,
//   Dropdown,
//   DropdownTrigger,
//   DropdownMenu,
//   DropdownItem,
//   Badge,
//   Accordion,
//   AccordionItem,
//   Tab,
//   Tabs,
// } from "@heroui/react";
// import AdminPage from "../admin/page";

// export default function NextAdmin() {
//   const [isMobile, setIsMobile] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const [activePage, setActivePage] = useState("Dashboard");

//   useEffect(() => {
//     const checkIsMobile = () => setIsMobile(window.innerWidth < 768);
//     checkIsMobile();
//     window.addEventListener("resize", checkIsMobile);
//     return () => window.removeEventListener("resize", checkIsMobile);
//   }, []);

//   const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

//   const handleMenuClick = (name: string) => {
//     setActivePage(name);
//     if (isMobile) setSidebarOpen(false);
//   };

//   const renderPage = () => {
//     switch (activePage) {
//       case "Profile":
//         return <div>Profile</div>;
//       case "Calendar":
//         return <div>Canlender</div>;
//       case "Forms":
//         return <div>FormsPage</div>;
//       case "Tables":
//         return <div>TablesPage</div>;
//       case "Pages":
//         return <div>Pages</div>;
//       case "Charts":
//         return <div>ChartsPage</div>;
//       case "UI Elements":
//         return <div>UIElementsPage</div>;
//       default:
//         return <AdminPage/>;
//     }
//   };

//   const menuItems = [
//     { id: "dashboard", name: "Dashboard", icon: HomeIcon },
//     { id: "calendar", name: "Calendar", icon: CalendarDaysIcon },
//     { id: "profile", name: "Profile", icon: UserCircleIcon },
//     { id: "forms", name: "Forms", icon: DocumentTextIcon },
//     { id: "tables", name: "Tables", icon: TableCellsIcon },
//     { id: "pages", name: "Pages", icon: DocumentTextIcon },
//     { id: "others", name: "Others", icon: EllipsisHorizontalIcon },
//     { id: "charts", name: "Charts", icon: ChartBarIcon },
//     { id: "ui-elements", name: "UI Elements", icon: Squares2X2Icon },
//   ];

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {/* Mobile menu button */}
//       {isMobile && (
//         <Button
//           isIconOnly
//           onPress={toggleSidebar}
//           className="fixed top-4 left-4 z-50 bg-blue-600 text-white"
//           aria-label="Toggle menu"
//         >
//           {sidebarOpen ? (
//             <XMarkIcon className="h-6 w-6" />
//           ) : (
//             <Bars3Icon className="h-6 w-6" />
//           )}
//         </Button>
//       )}

//       {/* Overlay for mobile */}
//       {isMobile && sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-40"
//           onClick={toggleSidebar}
//         ></div>
//       )}

//       {/* Sidebar */}
//       <Card
//         className={`bg-white shadow-lg z-50 transition-transform duration-300 ease-in-out
//           ${
//             isMobile
//               ? `fixed top-0 left-0 h-full w-64 transform ${
//                   sidebarOpen ? "translate-x-0" : "-translate-x-full"
//                 }`
//               : "fixed top-0 left-0 h-screen w-64"
//           }`}
//       >
//         <CardBody className="p-0 overflow-hidden">
//           <div className="p-6 border-b border-gray-200">
//             <h1 className="text-xl font-bold text-gray-800 uppercase">hr system </h1>
//           </div>

//           <nav className="p-4 overflow-y-auto h-full">
//             <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
//               Main Menu
//             </h2>

//             <div className="space-y-1">
//               {menuItems.map((item) => (
//                 <div
//                   key={item.id}
//                   className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
//                     activePage === item.name
//                       ? "bg-blue-100 text-blue-600"
//                       : "text-gray-700 hover:bg-blue-50"
//                   }`}
//                   onClick={() => handleMenuClick(item.name)}
//                 >
//                   <item.icon className="h-5 w-5 mr-3" />
//                   <span className="font-medium">{item.name}</span>
//                 </div>
//               ))}
//             </div>
//           </nav>
//         </CardBody>
//       </Card>

//       {/* Main content */}
//       <div
//         className={`flex-1 flex flex-col overflow-auto ${
//           isMobile ? "" : "ml-64"
//         }`}
//       >
//         {/* Header */}
//         <Navbar
//           className={`fixed top-0 ${
//             isMobile ? "left-0 right-0" : "left-64 right-0"
//           } z-30 bg-white border-b shadow-sm h-16 px-6`}
//         >
//           <NavbarContent justify="start" className="flex-grow-0">
//             <div>
//               <h2 className="text-xl font-bold">{activePage}</h2>
//               <p className="text-sm text-gray-500">
//                 Next.js Admin Dashboard Solution
//               </p>
//             </div>
//           </NavbarContent>

//           <NavbarContent as="div" className="flex-1 max-w-lg mx-6" justify="center">
//             <Input
//               classNames={{
//                 base: "max-w-full h-10",
//                 mainWrapper: "h-full",
//                 input: "text-small",
//                 inputWrapper: "h-full font-normal text-default-500 bg-gray-100",
//               }}
//               placeholder="Search"
//               size="sm"
//               startContent={<MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />}
//               type="search"
//             />
//           </NavbarContent>

//           <NavbarContent justify="end">
//             <Button isIconOnly variant="light" className="text-gray-500">
//               <Badge color="danger" content="" shape="circle" placement="top-right">
//                 <BellIcon className="h-5 w-5" />
//               </Badge>
//             </Button>
//             <Dropdown placement="bottom-end">
//               <DropdownTrigger>
//                 <Button variant="light" className="flex items-center gap-2">
//                   <Avatar isBordered name="Danish Heilium" size="sm" className="bg-blue-500" />
//                   <span className="hidden sm:block">Danish Heilium</span>
//                   <ChevronDownIcon className="h-4 w-4" />
//                 </Button>
//               </DropdownTrigger>
//               <DropdownMenu aria-label="Profile Actions" variant="flat">
//                 <DropdownItem key="profile" className="h-14 gap-2">
//                   <p className="font-semibold">Signed in as</p>
//                   <p className="font-semibold">danish@example.com</p>
//                 </DropdownItem>
//                 <DropdownItem key="settings">My Settings</DropdownItem>
//                 <DropdownItem key="logout" color="danger">
//                   Log Out
//                 </DropdownItem>
//               </DropdownMenu>
//             </Dropdown>
//           </NavbarContent>
//         </Navbar>

//         {/* Page content */}
//         <main className="flex-1 p-6 mt-16">
//           <Card>
//             <CardBody>{renderPage()}</CardBody>
//           </Card>
//         </main>
//       </div>
//     </div>
//   );
// }

// "use client";

// import { useState, useEffect } from "react";
// import { usePathname } from "next/navigation";
// import {
//   HomeIcon,
//   CalendarDaysIcon,
//   UserCircleIcon,
//   DocumentTextIcon,
//   BellIcon,
//   MagnifyingGlassIcon,
//   ChevronDownIcon,
//   Bars3Icon,
//   XMarkIcon,
// } from "@heroicons/react/24/outline";
// import {
//   Avatar,
//   Navbar,
//   NavbarContent,
//   Input,
//   Button,
//   Card,
//   CardBody,
//   Dropdown,
//   DropdownTrigger,
//   DropdownMenu,
//   DropdownItem,
//   Badge,
// } from "@heroui/react";
// import Link from "next/link";

// export default function AdminLayout({
//   children,
// }: {
//   children: React.ReactNode;
// }) {
//   const [isMobile, setIsMobile] = useState(false);
//   const [sidebarOpen, setSidebarOpen] = useState(false);
//   const pathname = usePathname();

//   // Get active page from pathname
//   const getActivePage = () => {
//     if (pathname === "/admin") return "Dashboard";
//     if (pathname === "/admin/profile") return "Profile";
//     if (pathname === "/admin/calendar") return "Calendar";
//     if (pathname === "/admin/forms") return "Forms";
//     return "Dashboard";
//   };

//   const activePage = getActivePage();

//   useEffect(() => {
//     const checkIsMobile = () => setIsMobile(window.innerWidth < 768);
//     checkIsMobile();
//     window.addEventListener("resize", checkIsMobile);
//     return () => window.removeEventListener("resize", checkIsMobile);
//   }, []);

//   const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

//   const menuItems = [
//     { id: "dashboard", name: "Dashboard", icon: HomeIcon, href: "/admin" },
//     {
//       id: "calendar",
//       name: "Calendar",
//       icon: CalendarDaysIcon,
//       href: "/admin/calendar",
//     },
//     {
//       id: "profile",
//       name: "Profile",
//       icon: UserCircleIcon,
//       href: "/admin/profile",
//     },
//     {
//       id: "forms",
//       name: "Forms",
//       icon: DocumentTextIcon,
//       href: "/admin/forms",
//     },
//   ];

//   return (
//     <div className="flex h-screen bg-gray-100">
//       {isMobile && (
//         <Button
//           isIconOnly
//           onPress={toggleSidebar}
//           className="fixed top-4 left-4 z-50 bg-blue-600 text-white"
//           aria-label="Toggle menu"
//         >
//           {sidebarOpen ? (
//             <XMarkIcon className="h-6 w-6" />
//           ) : (
//             <Bars3Icon className="h-6 w-6" />
//           )}
//         </Button>
//       )}
//       {isMobile && sidebarOpen && (
//         <div
//           className="fixed inset-0 bg-black bg-opacity-50 z-40"
//           onClick={toggleSidebar}
//         ></div>
//       )}
//       <Card
//         className={`bg-white shadow-lg z-50 transition-transform duration-300 ease-in-out
//           ${
//             isMobile
//               ? `fixed top-0 left-0 h-full w-64 transform ${
//                   sidebarOpen ? "translate-x-0" : "-translate-x-full"
//                 }`
//               : "fixed top-0 left-0 h-screen w-64"
//           }`}
//       >
//         <CardBody className="p-0 overflow-hidden">
//           <div className="p-6 border-b border-gray-200">
//             <h1 className="text-xl font-bold text-gray-800">NextAdmin</h1>
//           </div>

//           <nav className="p-4 overflow-y-auto h-full">
//             <h2 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">
//               Main Menu
//             </h2>

//             <div className="space-y-1">
//               {menuItems.map((item) => (
//                 <Link
//                   key={item.id}
//                   href={item.href}
//                   className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
//                     activePage === item.name
//                       ? "bg-blue-100 text-blue-600"
//                       : "text-gray-700 hover:bg-blue-50"
//                   }`}
//                   onClick={() => isMobile && setSidebarOpen(false)}
//                 >
//                   <item.icon className="h-5 w-5 mr-3" />
//                   <span className="font-medium">{item.name}</span>
//                 </Link>
//               ))}
//             </div>
//           </nav>
//         </CardBody>
//       </Card>
//       <div
//         className={`flex-1 flex flex-col overflow-auto ${
//           isMobile ? "" : "ml-64"
//         }`}
//       >
//         <Navbar
//           className={`fixed top-0 ${
//             isMobile ? "left-0 right-0" : "left-64 right-0"
//           } z-30 bg-white border-b shadow-sm h-16 px-6`}
//         >
//           <NavbarContent justify="start" className="flex-grow-0">
//             <div>
//               <h2 className="text-xl font-bold">{activePage}</h2>
//               <p className="text-sm text-gray-500">
//                 Next.js Admin Dashboard Solution
//               </p>
//             </div>
//           </NavbarContent>

//           <NavbarContent
//             as="div"
//             className="flex-1 max-w-lg mx-6"
//             justify="center"
//           >
//             <Input
//               classNames={{
//                 base: "max-w-full h-10",
//                 mainWrapper: "h-full",
//                 input: "text-small",
//                 inputWrapper: "h-full font-normal text-default-500 bg-gray-100",
//               }}
//               placeholder="Search"
//               size="sm"
//               startContent={
//                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-400" />
//               }
//               type="search"
//             />
//           </NavbarContent>

//           <NavbarContent justify="end">
//             <Button isIconOnly variant="light" className="text-gray-500">
//               <Badge
//                 color="danger"
//                 content=""
//                 shape="circle"
//                 placement="top-right"
//               >
//                 <BellIcon className="h-5 w-5" />
//               </Badge>
//             </Button>
//             <Dropdown placement="bottom-end">
//               <DropdownTrigger>
//                 <Button variant="light" className="flex items-center gap-2">
//                   <Avatar
//                     isBordered
//                     name="Danish Heilium"
//                     size="sm"
//                     className="bg-blue-500"
//                   />
//                   <span className="hidden sm:block">Danish Heilium</span>
//                   <ChevronDownIcon className="h-4 w-4" />
//                 </Button>
//               </DropdownTrigger>
//               <DropdownMenu aria-label="Profile Actions" variant="flat">
//                 <DropdownItem key="profile" className="h-14 gap-2">
//                   <p className="font-semibold">Signed in as</p>
//                   <p className="font-semibold">danish@example.com</p>
//                 </DropdownItem>
//                 <DropdownItem key="settings">My Settings</DropdownItem>
//                 <DropdownItem key="logout" color="danger">
//                   Log Out
//                 </DropdownItem>
//               </DropdownMenu>
//             </Dropdown>
//           </NavbarContent>
//         </Navbar>

//         {/* Page content */}
//         <main className="flex-1 p-6 mt-16">
//           <Card>
//             <CardBody>{children}</CardBody>
//           </Card>
//         </main>
//       </div>
//     </div>
//   );
// }

"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import {
  HomeIcon,
  CalendarDaysIcon,
  UserCircleIcon,
  DocumentTextIcon,
  BellIcon,
  MagnifyingGlassIcon,
  ChevronDownIcon,
  Bars3Icon,
  XMarkIcon,
} from "@heroicons/react/24/outline";
import {
  Avatar,
  Navbar,
  NavbarContent,
  Input,
  Button,
  Card,
  CardBody,
  Dropdown,
  DropdownTrigger,
  DropdownMenu,
  DropdownItem,
  Badge,
} from "@heroui/react";
import Link from "next/link";
import { MdManageAccounts } from "react-icons/md";
import { useSession, signOut } from "next-auth/react";
export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isMobile, setIsMobile] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [expandedItems, setExpandedItems] = useState<string[]>([]);
  const pathname = usePathname();

  // Toggle submenu expansion
  const toggleExpanded = (id: string) => {
    if (expandedItems.includes(id)) {
      setExpandedItems(expandedItems.filter((item) => item !== id));
    } else {
      setExpandedItems([...expandedItems, id]);
    }
  };

  // Get active page from pathname
  const getActivePage = () => {
    if (pathname === "/admin" || pathname.startsWith("/admin/dashboard"))
      return "Dashboard";
    if (pathname === "/admin/profile") return "Profile";
    if (pathname === "/admin/calendar") return "Calendar";
    if (pathname === "/admin/forms") return "Forms";
    if (pathname === "/admin/management") return "Management";
  };

  const activePage = getActivePage();

  // Check if a path is active
  const isActive = (href: string) => {
    if (href === "/admin") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  useEffect(() => {
    const checkIsMobile = () => setIsMobile(window.innerWidth < 768);
    checkIsMobile();
    window.addEventListener("resize", checkIsMobile);
    return () => window.removeEventListener("resize", checkIsMobile);
  }, []);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const menuItems = [
    {
      id: "dashboard",
      name: "Dashboard",
      icon: HomeIcon,
      href: "/admin",
      subItems: [
        {
          id: "ecommerce",
          name: "Management",
          href: "/admin/dashboard/ecommerce",
          icon: <MdManageAccounts />,
        },
      ],
    },
    {
      id: "calendar",
      name: "Calendar",
      icon: CalendarDaysIcon,
      href: "/admin/calendar",
    },
    {
      id: "profile",
      name: "Profile",
      icon: UserCircleIcon,
      href: "/admin/profile",
    },
    {
      id: "forms",
      name: "Forms",
      icon: DocumentTextIcon,
      href: "/admin/forms",
    },
    {
      id: "management",
      name: "Management",
      icon: UserCircleIcon,
      href: "/admin/management",
    },
  ];
  const { data: session } = useSession();
  const handleLogOut = async () => {
    await signOut({ callbackUrl: "/login" });
  };
  return (
    <div className="flex h-screen bg-gray-100">
      {/* Mobile menu button */}
      {isMobile && (
        <Button
          isIconOnly
          onPress={toggleSidebar}
          className="fixed top-4 left-1 z-50"
          aria-label="Toggle menu"
          variant="light"
        >
          {sidebarOpen ? (
            <XMarkIcon className="h-7 w-7 text-white" />
          ) : (
            <Bars3Icon className="h-7 w-7 text-white" />
          )}
        </Button>
      )}

      {/* Overlay for mobile */}
      {isMobile && sidebarOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40"
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sidebar */}
      <Card
        className={`bg-[#009688] z-50 transition-transform duration-300 ease-in-out
          ${
            isMobile
              ? `fixed top-0 left-0 h-full w-64 transform ${
                  sidebarOpen ? "translate-x-0" : "-translate-x-full"
                }`
              : "fixed top-0 left-0 h-screen w-64"
          }`}
        radius="none"
      >
        <CardBody className="p-0 overflow-hidden">
          <div className="p-6 border-gray-200">
            <h1 className="text-xl font-bold text-white uppercase">
              hr system
            </h1>
          </div>

          <nav className="p-4 overflow-y-auto h-ful">
            <div className="space-y-1">
              {menuItems.map((item) => (
                <div key={item.id}>
                  {item.subItems ? (
                    <>
                      <div
                        className={`flex items-center justify-between p-3 rounded-lg cursor-pointer transition-colors ${
                          activePage === item.name
                            ? "bg-[#89badc] text-white"
                            : "text-white hover:bg-[#89badc]"
                        }`}
                        onClick={() => toggleExpanded(item.id)}
                      >
                        <div className="flex items-center">
                          <item.icon className="h-5 w-5 mr-3" />
                          <span className="font-medium">{item.name}</span>
                        </div>
                        <ChevronDownIcon
                          className={`h-4 w-4 transition-transform ${
                            expandedItems.includes(item.id) ? "rotate-180" : ""
                          }`}
                        />
                      </div>

                      {/* CSS-based collapsible submenu */}
                      <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${
                          expandedItems.includes(item.id)
                            ? "max-h-40"
                            : "max-h-0"
                        }`}
                      >
                        <div className="ml-6 mt-1 space-y-1">
                          {item.subItems.map((subItem) => (
                            <Link
                              key={subItem.id}
                              href={subItem.href}
                              className={`flex items-center p-2 rounded-lg text-sm transition-colors ${
                                isActive(subItem.href)
                                  ? "bg-[#89badc] text-white"
                                  : "text-white hover:bg-[#89badc]"
                              }`}
                              onClick={() => isMobile && setSidebarOpen(false)}
                            >
                              <span className="text-sm font-medium">
                                {subItem.name}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={`flex items-center p-3 rounded-lg cursor-pointer transition-colors ${
                        activePage === item.name
                          ? "bg-[#89badc] text-white"
                          : "text-white hover:bg-[#89badc]"
                      }`}
                      onClick={() => isMobile && setSidebarOpen(false)}
                    >
                      <item.icon className="h-5 w-5 mr-3" />
                      <span className="font-medium">{item.name}</span>
                    </Link>
                  )}
                </div>
              ))}
            </div>
          </nav>
        </CardBody>
      </Card>

      {/* Main content */}
      <div
        className={`flex-1 flex flex-col overflow-auto ${
          isMobile ? "" : "ml-64"
        }`}
      >
        {/* Header */}
        <Navbar
          className={`fixed top-0  ${
            isMobile ? "left-0 right-0" : "left-64 right-0"
          } z-30 bg-[#009688] shadow-sm h-20 px-6`}
        >
          <NavbarContent justify="start" className="flex-grow-0">
            <div>
              <h2 className="text-xl font-bold text-white">{activePage}</h2>
              <p className="hidden sm:block text-sm text-white">
                Admin Dashboard Solution
              </p>
            </div>
          </NavbarContent>

          <NavbarContent
            as="div"
            className="flex-1 max-w-lg mx-6"
            justify="center"
          >
            <Input
              classNames={{
                base: "max-w-full h-10",
                mainWrapper: "h-full",
                input: "text-small",
                inputWrapper:
                  "hidden sm:block h-full font-normal text-default-500 bg-white",
              }}
              placeholder="Search"
              size="sm"
              startContent={<MagnifyingGlassIcon className="h-5 w-5 " />}
              type="search"
            />
          </NavbarContent>

          <NavbarContent justify="end">
            <Button isIconOnly variant="light" className="text-white">
              <Badge
                color="danger"
                content=""
                shape="circle"
                placement="top-right"
              >
                <BellIcon className="h-5 w-5" />
              </Badge>
            </Button>
            <Dropdown placement="bottom-end">
              <DropdownTrigger>
                <Button
                  variant="light"
                  className="flex items-center gap-2 text-white"
                >
                  <Avatar
                    isBordered
                    name={session?.user?.name as string}
                    size="sm"
                    color="primary"
                  />
                  <span className="hidden sm:block">{session?.user?.name}</span>
                  <ChevronDownIcon className="h-4 w-4" />
                </Button>
              </DropdownTrigger>
              <DropdownMenu aria-label="Profile Actions" variant="flat">
                <DropdownItem key="profile" className="h-14 gap-2">
                  <p className="font-semibold">Signed in as</p>
                  <p className="font-semibold">{session?.user?.email}</p>
                </DropdownItem>
                <DropdownItem key="settings">My Settings</DropdownItem>
                <DropdownItem
                  onPress={handleLogOut}
                  key="logout"
                  color="danger"
                >
                  Log Out
                </DropdownItem>
              </DropdownMenu>
            </Dropdown>
          </NavbarContent>
        </Navbar>

        {/* Page content */}
        <main className="flex-1 p-6 mt-16">
          <div>{children}</div>
        </main>
      </div>
    </div>
  );
}
