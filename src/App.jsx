import React from "react";

export default function App() {
  const FORM_SRC =
    "https://docs.google.com/forms/d/e/1FAIpQLSeQ_8gvF2ZkKzNGvXPuT68rtVJdo6ULbEcTK6xg5Zqtn_49RQ/viewform?embedded=true";

  return (
    <main className="page">
      {/* <header className="header">
        <img
          src="/logo.svg"
          alt="LipaGas"
          className="logo"
          width="40"
          height="40"
        />
        <h1 className="title">LipaGas Vendor Registration</h1>
      </header> */}

      <section className="frameWrap">
        {/* Responsive iframe. Height fills viewport and more content can scroll */}
        <iframe
          src="https://docs.google.com/forms/d/e/1FAIpQLSeQ_8gvF2ZkKzNGvXPuT68rtVJdo6ULbEcTK6xg5Zqtn_49RQ/viewform"
          width="100%"
          height="800"
          frameborder="0"
          marginheight="0"
          marginwidth="0">
        </iframe>


      </section>

      {/* <footer className="footer">
        <small>© {new Date().getFullYear()} LipaGas Limited</small>
      </footer> */}
    </main>
  );
}
