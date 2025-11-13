import style from "./Layout.module.css";

function Layout({ children }) {
  return (
    <>
      <header className={style.header}>
        <h1>Book App </h1>
        <p>Fereshteh | React.js</p>
      </header>
      {children}
      <footer className={style.footer}>
        <p> Book Library Writer by Fereshteh</p>
      </footer>
    </>
  );
}
export default Layout;
