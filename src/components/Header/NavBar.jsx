function NavBar() {
  return (
    <nav className="flex gap-8">
      <a href="#home" className="text-white hover:text-gray-300">
        Home
      </a>
      <a href="#categories" className="text-white hover:text-gray-300">
        Categories
      </a>
      <a href="#genres" className="text-white hover:text-gray-300">
        Genres
      </a>
      <a href="#about" className="text-white hover:text-gray-300">
        About Us
      </a>
    </nav>
  );
}

export default NavBar;
