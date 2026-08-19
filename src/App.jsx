import "./App.css";
import Sidebar from "./Components/Sidebar";
import MainContent from "./Components/MainContent";

function App() {
  return (
    <>
      <div className="grid grid-cols-[auto_1fr]">
        <div className="bg-black p-2xl col-span-1 border-r border-r-accent">
          <Sidebar />
        </div>
        <div className="col-start-2">
          <MainContent />
        </div>
      </div>
    </>
  );
}

export default App;
