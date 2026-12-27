
const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-gray-900 px-6 py-10 text-gray-300">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 text-center sm:flex-row sm:text-left">
        {/* Contact Info */}
        <div className="space-y-1 text-sm">
          <p>
            <span className="font-medium text-white">Email:</span>{" "}
            <a
              href="mailto:thiba800@hotmail.com"
              className="transition-colors hover:text-white"
            >
              thiba800@hotmail.com
            </a>
          </p>
          <p>
            <span className="font-medium text-white">Phone:</span>{" "}
            <a
              href="tel:+919944880268"
              className="transition-colors hover:text-white"
            >
              +91-9944880268
            </a>
          </p>
        </div>

        {/* Copyright */}
        <div className="text-sm text-gray-400">
          <p>&copy; 2026 All rights reserved.</p>
        </div>

        {/* Social Links */}
        <div className="flex items-center gap-5 text-sm font-medium">
          <a href="#facebook" className="transition-colors hover:text-white">
            Facebook
          </a>
          <a href="#instagram" className="transition-colors hover:text-white">
            Instagram
          </a>
          <a href="#twitter" className="transition-colors hover:text-white">
            Twitter
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
