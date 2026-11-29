import Header from "./components/Header";
import "./App.css"
import SideNavigation from "./components/SideNavigation";
import MainContent from "./components/MainContent";
import SuggestedSection from "./components/SuggestedSection";

function App() {
  return <div className="flex flex-col h-screen w-screen overflow-hidden">
    <Header />
    <div className="flex flex-1 min-h-0 justify-between">
      <SideNavigation />
      <MainContent />
      <SuggestedSection />
    </div>
  </div>
}

export default App;
