import Sidebar from './Sidebar';

const AppShell = ({ children }) => (
  <div className="flex min-h-screen bg-base">
    <Sidebar />
    <main className="flex-1 p-8 max-w-[1400px]">{children}</main>
  </div>
);

export default AppShell;
