function Navbar() {
  return (
    <div className="main">
      <div className="container__one">
        <h1>Wrestlers 🤼‍♂️ </h1>
      </div>

      <div className="container__two">
      
        <i className="fa-solid fa-magnifying-glass" style={{ color: "rgba(234, 233, 236, 1)" }}></i>
      </div>

      <div className="container__three">
        <h2>
          <a href="#home">Home</a>
        </h2>
        <h2>
          <a href="#Shop">Shop</a>
        </h2>
      </div>
    </div>
  );
}

export default Navbar;