const Header = () => {
  return (
    <header className="header">
      <div className="left-side">
        <h1>Logo</h1>
        <h1>Blog</h1>

        <input
          type="text"
          className="input"
          placeholder="What do you want to read?"
        />
      </div>

      <h5 className="signin">Sign In</h5>
    </header>
  );
};

export default Header;
