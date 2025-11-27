function Footer() {
  return (
    <footer className="footer footer-center p-4 bg-base-200 text-base-content text-xs">
      <aside className="flex flex-col sm:flex-row gap-1 items-center">
        <span>CommercePro &copy; {new Date().getFullYear()}</span>
        <span className="opacity-70">
          Built with React, Tailwind CSS &amp; daisyUI
        </span>
      </aside>
    </footer>
  );
}

export default Footer;
