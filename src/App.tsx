
import SidebarComponent from "./components/sidebar/Sidbar.component";

// Define Props Interface

function App() {
  // Define state type

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <SidebarComponent />

      {/* <main
        className={`min-h-screen pt-20 transition-all duration-300 lg:pt-0 ${
          collapsed ? "lg:ml-20" : "lg:ml-[270px]"
        }`}
      >
       
      </main> */}
    </div>
  );
}

export default App;
