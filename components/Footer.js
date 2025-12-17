import React from "react";

function Footer() {
  return (
    <footer className="bg-dark text-white text-center py-3 mt-5 shadow-lg">
      <p className="mb-0">
        © {new Date().getFullYear()} <b>FoodieExpress</b> 🍔 — Made with ❤️ by Bhoomi kushwaha
      </p>
    </footer>
  );
}

export default Footer;
