import React from "react";
import { MacbookScroll } from "@/components/ui/macbook-scroll";
import { useTheme } from "./ThemeContext";

export function MacbookScrollDemo() {
  const { darkMode, setDarkMode } = useTheme();
  
  return (
    <div className={`w-full overflow-hidden ${darkMode ? 'bg-gradient-to-b from-[#0B0B0F] to-[#111118]' : 'bg-gradient-to-b from-white to-gray-50'}`}>
     <MacbookScroll
       darkMode={darkMode}
       title={
         <span>
           Where visuals break the screen <br /> and tell real stories.
         </span>
       }
       badge={null}
       src={`/linear.webp`}
       showGradient={false}
     />
    </div>
  );
}