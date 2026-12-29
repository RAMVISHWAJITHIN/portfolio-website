import { lazy, Suspense } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./App.css";

const CharacterModel = lazy(() => import("./components/Character"));
const MainContainer = lazy(() => import("./components/MainContainer"));
const MyWorks = lazy(() => import("./pages/MyWorks"));
const MyCareer = lazy(() => import("./pages/MyCareer"));
const Play = lazy(() => import("./pages/Play"));
const ChessPage = lazy(() => import("./pages/Chess"));
const ChatBot = lazy(() => import("./components/ChatBot"));
const AppearanceSettings = lazy(() => import("./components/AppearanceSettings"));
import Navbar from "./components/Navbar";
import { LoadingProvider } from "./context/LoadingProvider";
import { ChatBotProvider } from "./context/ChatBotProvider";
import { AppearanceProvider } from "./context/AppearanceProvider";

const App = () => {
  return (
    <BrowserRouter>
      <AppearanceProvider>
      <ChatBotProvider>
        <Navbar />
        <Routes>
          <Route
            path="/"
            element={
              <LoadingProvider>
                <Suspense>
                  <MainContainer>
                    <Suspense>
                      <CharacterModel />
                    </Suspense>
                  </MainContainer>
                </Suspense>
              </LoadingProvider>
            }
          />
          <Route
            path="/myworks"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <MyWorks />
              </Suspense>
            }
          />
          <Route
            path="/mycareer"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <MyCareer />
              </Suspense>
            }
          />
          <Route
            path="/chess"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <ChessPage />
              </Suspense>
            }
          />
          <Route
            path="/play"
            element={
              <Suspense fallback={<div>Loading...</div>}>
                <Play />
              </Suspense>
            }
          />
        </Routes>
        <Suspense fallback={null}>
          <ChatBot />
        </Suspense>
        <Suspense fallback={null}>
          <AppearanceSettings />
        </Suspense>
        <Analytics />
        <SpeedInsights />
      </ChatBotProvider>
      </AppearanceProvider>
    </BrowserRouter>
  );
};

export default App;
