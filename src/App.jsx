import React, { useState } from "react";
import { Home } from "./assets/ui/component/Home";
import Sectiona from "./assets/ui/component/Sectiona";
import Sectionb from "./assets/ui/component/Sectionb";
import Map from "./assets/ui/component/Map";
import Comment from "./assets/ui/component/Comment";
import Footer from "./assets/ui/component/Footer";
import Animation from "./assets/ui/component/Animation";

function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      {isLoading && (
        <Animation onComplete={() => setIsLoading(false)} />
      )}

      <div className={`${isLoading ? 'h-screen overflow-hidden' : ''}`}>
        <main className="min-h-screen bg-[#0f0f0f] antialiased selection:bg-white selection:text-black">
          <Home />
        </main>
        <Sectiona />
        <Sectionb />
        <Map />
        <Comment />
        <Footer />
      </div>
    </>
  );
}

export default App;