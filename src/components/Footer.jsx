function Footer() {
  return (
    <footer className="bg-black text-white px-10 py-10 mt-20">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <h2 className="text-lg font-semibold">Ryze</h2>

        <p className="text-sm text-gray-400">
          © {new Date().getFullYear()} Ryze. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
