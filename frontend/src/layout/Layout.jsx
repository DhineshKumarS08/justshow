import Navbar from "../components/Navbar";

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col">
      <Navbar />
      <main className="flex-grow">
        {children}
      </main>
      <footer className="bg-black text-gray-500 py-6 text-center text-sm border-t border-gray-800">
        &copy; {new Date().getFullYear()} JustShow. All rights reserved.
      </footer>
    </div>
  );
};

export default Layout;
