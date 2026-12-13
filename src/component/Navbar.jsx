import { Link } from "react-router-dom"

// Link ব্যবহার করে এক Page থেকে অন্য Page-এ যাওয়া যায়।

const Navbar = () => {
    return (
        <nav>
            <h2>My Website</h2>

            <div>
                <Link to="/">Home</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </div>
        </nav>
    )
}

export default Navbar