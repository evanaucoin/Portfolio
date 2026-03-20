import { HomePageChrome } from "./components/HomePageChrome";
import { WheelCardStack } from "./components/WheelCardStack";

export default function HomePage() {
  return (
    <main className="relative w-full h-screen overflow-hidden bg-[#F5F5F3]">
      <HomePageChrome />
      <div className="relative z-10 h-full w-full">
        <WheelCardStack />
      </div>
    </main>
  );
}
