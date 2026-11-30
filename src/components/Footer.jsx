export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="fgrid">
          <div data-rv>
            <a className="logo" href="#top" style={{ color: "#fff" }}><i>A</i>Ajark Solutions</a>
            <p style={{ marginTop: 14, maxWidth: "26em" }}>Engineering the future of digital marketing with AI-native solutions.</p>
            <p style={{ marginTop: 14 }}>
              <a href="https://www.facebook.com/ajark.a.2025/" rel="noopener">Facebook</a> ·{" "}
              <a href="https://www.instagram.com/ajark_itsolutions/" rel="noopener">Instagram</a> ·{" "}
              <a href="https://www.linkedin.com/company/ajark-it-solutions" rel="noopener">LinkedIn</a>
            </p>
          </div>
          <div data-rv>
            <h4>Solutions</h4>
            <ul>
              <li><a href="#services">AI marketing</a></li><li><a href="#services">Content hub</a></li>
              <li><a href="#services">Brand growth</a></li><li><a href="#services">Dev ops</a></li>
            </ul>
          </div>
          <div data-rv>
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About us</a></li><li><a href="#services">Our services</a></li>
              <li><a href="#contact">Get in touch</a></li><li><a href="#learn">Knowledge base</a></li>
            </ul>
          </div>
          <div data-rv>
            <h4>Contact</h4>
            <ul>
              <li><a href="tel:+919030320411">India: +91 90303 20411</a></li>
              <li><a href="tel:+971559923473">Dubai: +971 55 992 3473</a></li>
              <li style={{ marginTop: 12 }}><b style={{ color: "#fff" }}>India:</b> 5th Floor, Western Aqua, Workafella, Kondapur, Hyderabad 500084</li>
              <li><b style={{ color: "#fff" }}>UAE:</b> 26th Floor, Amber Gem Tower, Sheikh Khalifa Street, Ajman</li>
            </ul>
          </div>
        </div>
        <div className="legal">
          <span>© 2026 Ajark IT Solutions. All rights reserved.</span>
          <span><a href="#">Privacy policy</a><a href="#">Terms of engagement</a><a href="#">Refund policy</a></span>
        </div>
      </div>
    </footer>
  );
}
