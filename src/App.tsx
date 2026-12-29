import { useState } from "react";
import SidebarComponent from "./components/sidebar/Sidbar.component";

function App() {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SidebarComponent
        collapsed={collapsed}
        setCollapsed={setCollapsed}
      />

      <main
        className={`min-h-screen pt-20 transition-all duration-300 lg:pt-0 ${
          collapsed ? "lg:ml-20" : "lg:ml-[270px]"
        }`}
      >
        {/* Your portfolio sections */}
      </main>
    </div>
  );
}

export default App;