
import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom"

import Navbar from "./component/Navbar"
import Footer from "./component/Footer"

import HomePage from "./pages/HomePage"
import AboutPage from "./pages/AboutPage"
import ContactPage from "./pages/ContactPage"
import NotFound from "./pages/NotFound"

import "./App.css"

const Layout = () => {
    return (
        <>
            <Navbar />

            <Outlet /> 
            
             {/* Outlet → যে Page Open করবে সেটি দেখাবে। */}

            <Footer />
        </>
    )
}

const router = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                index: true,
                element: <HomePage />
            },
            {
                path: "about",
                element: <AboutPage />
            },
            {
                path: "contact",
                element: <ContactPage />
            },
            {
                 path: "*",
                 element: <NotFound />
            }
        ]
    }
], {
    basename: import.meta.env.BASE_URL
})

const App = () => {
    return (
        <RouterProvider router={router} />
    )
}

export default App
