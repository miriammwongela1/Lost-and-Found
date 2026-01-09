function Footer() {
  return (
    <footer
      style={{
        width: "100%",
        padding: "20px 0",
        marginTop: "40px",
        background: "linear-gradient(100deg, #86a8cc, #84d9a896)",
        textAlign: "center",
        color: "white",
        fontWeight: "600",
        fontSize: "16px",
      }}
    >
      © {new Date().getFullYear()} Lost & Found App. All rights reserved.
    </footer>
  );
}

export default Footer;
