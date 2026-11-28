import Header from "./components/nav_components/Header";
import "./App.css"
import SideNavigation from "./components/nav_components/SideNavigation";
import MainContent from "./components/MainContent";

function App() {
  return <div className="flex flex-col h-screen w-screen overflow-hidden">
    <Header />
    <div className="flex flex-1 min-h-0">
      <SideNavigation />
      <MainContent />
    </div>
  </div>
}

export default App;
