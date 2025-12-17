"use client";
import React, { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { cn } from "@/lib/utils";
import {
  IconBrightnessDown,
  IconBrightnessUp,
  IconCaretRightFilled,
  IconCaretUpFilled,
  IconChevronUp,
  IconMicrophone,
  IconMoon,
  IconPlayerSkipForward,
  IconPlayerTrackNext,
  IconPlayerTrackPrev,
  IconTable,
  IconVolume,
  IconVolume2,
  IconVolume3,
} from "@tabler/icons-react";
import { IconSearch } from "@tabler/icons-react";
import { IconWorld } from "@tabler/icons-react";
import { IconCommand } from "@tabler/icons-react";
import { IconCaretLeftFilled } from "@tabler/icons-react";
import { IconCaretDownFilled } from "@tabler/icons-react";

export const MacbookScroll = ({
  src,
  showGradient,
  title,
  badge,
  darkMode = false
}) => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if (window && window.innerWidth < 768) {
      setIsMobile(true);
    }
  }, []);

  const scaleX = useTransform(scrollYProgress, [0, 0.3], [1.2, isMobile ? 1 : 1.5]);
  const scaleY = useTransform(scrollYProgress, [0, 0.3], [0.6, isMobile ? 1 : 1.5]);
  const translate = useTransform(scrollYProgress, [0, 1], [0, 1500]);
  const rotate = useTransform(scrollYProgress, [0.1, 0.12, 0.3], [-28, -28, 0]);
  const textTransform = useTransform(scrollYProgress, [0, 0.3], [0, 100]);
  const textOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);

  return (
    <div
      ref={ref}
      className="flex  shrink-0 scale-[0.35] transform flex-col items-center justify-start py-0 [perspective:800px] sm:scale-50 md:scale-100 md:py-40">
      <motion.h2
        style={{
          translateY: textTransform,
          opacity: textOpacity,
        }}
        className={`mb-12 text-center text-3xl font-bold ${darkMode ? 'text-neutral-200' : 'text-neutral-800'}`}>
        {title || (
          <span>
            This Macbook is built with Tailwindcss. <br /> No kidding.
          </span>
        )}
      </motion.h2>
      <Lid
        src={src}
        scaleX={scaleX}
        scaleY={scaleY}
        rotate={rotate}
        translate={translate}
        darkMode={darkMode}
      />
      <div
        className={`relative -z-10 h-[22rem] w-[32rem] overflow-hidden rounded-2xl ${darkMode ? 'bg-gradient-to-b from-[#1a1a1d] to-[#272729]' : 'bg-gradient-to-b from-gray-200 to-gray-300'}`}>
        <div className="relative h-10 w-full">
          <div className={`absolute inset-x-0 mx-auto h-4 w-[80%] ${darkMode ? 'bg-gradient-to-b from-[#0a0a0a] to-[#050505]' : 'bg-gradient-to-b from-[#050505] to-[#1a1a1d]'}`} />
        </div>
        <div className="relative flex">
          <div className="mx-auto h-full w-[10%] overflow-hidden">
            <SpeakerGrid darkMode={darkMode} />
          </div>
          <div className="mx-auto h-full w-[80%]">
            <Keypad darkMode={darkMode} />
          </div>
          <div className="mx-auto h-full w-[10%] overflow-hidden">
            <SpeakerGrid darkMode={darkMode} />
          </div>
        </div>
        <Trackpad darkMode={darkMode} />
        <div
          className={`absolute inset-x-0 bottom-0 mx-auto h-2 w-20 rounded-tl-3xl rounded-tr-3xl ${darkMode ? 'bg-gradient-to-t from-[#272729] to-[#050505]' : 'bg-gradient-to-t from-gray-300 to-gray-400'}`} />
        {showGradient && (
          <div
            className={`absolute inset-x-0 bottom-0 z-50 h-40 w-full ${darkMode ? 'bg-gradient-to-t from-[#0B0B0F] via-[#0B0B0F] to-transparent' : 'bg-gradient-to-t from-white via-white to-transparent'}`}></div>
        )}
        {badge && <div className="absolute bottom-4 left-4">{badge}</div>}
      </div>
    </div>
  );
};

export const Lid = ({
  scaleX,
  scaleY,
  rotate,
  translate,
  src,
  darkMode = false
}) => {
  return (
    <div className="relative [perspective:800px]">
      <div
        style={{
          transform: "perspective(800px) rotateX(-25deg) translateZ(0px)",
          transformOrigin: "bottom",
          transformStyle: "preserve-3d",
        }}
        className={`relative h-[12rem] w-[32rem] rounded-2xl ${darkMode ? 'bg-gradient-to-b from-[#010101] to-[#0a0a0a]' : 'bg-gradient-to-b from-[#010101] to-[#1a1a1a]'} p-2`}>
        <div
          style={{
            boxShadow: darkMode ? "0px 2px 0px 2px #171717 inset" : "0px 2px 0px 2px #333 inset",
          }}
          className={`absolute inset-0 flex items-center justify-center rounded-lg ${darkMode ? 'bg-gradient-to-b from-[#010101] to-[#050505]' : 'bg-gradient-to-b from-[#010101] to-[#1a1a1a]'}`}>
          <span className="text-white">
            <AceternityLogo />
          </span>
        </div>
      </div>
      <motion.div
        style={{
          scaleX: scaleX,
          scaleY: scaleY,
          rotateX: rotate,
          translateY: translate,
          transformStyle: "preserve-3d",
          transformOrigin: "top",
        }}
        className={`absolute inset-0 h-96 w-[32rem] rounded-2xl ${darkMode ? 'bg-gradient-to-b from-[#010101] to-[#0a0a0a]' : 'bg-gradient-to-b from-[#010101] to-[#1a1a1a]'} p-2`}>
        <div className={`absolute inset-0 rounded-lg ${darkMode ? 'bg-gradient-to-b from-[#1e1e21] to-[#272729]' : 'bg-gradient-to-b from-[#2e2e31] to-[#3a3a3d]'}`} />
        <img
          src={src}
          alt="aceternity logo"
          className="absolute inset-0 h-full w-full rounded-lg object-cover object-left-top" />
      </motion.div>
    </div>
  );
};

export const Trackpad = ({ darkMode = false }) => {
  return (
    <div
      className={`mx-auto my-1 h-32 w-[40%] rounded-xl ${darkMode ? 'bg-gradient-to-b from-[#1a1a1d] to-[#272729]' : 'bg-gradient-to-b from-gray-100 to-gray-200'}`}
      style={{
        boxShadow: "0px 0px 1px 1px #00000020 inset",
      }}></div>
  );
};

export const Keypad = ({ darkMode = false }) => {
  return (
    <div
      className={`mx-1 h-full [transform:translateZ(0)] rounded-md ${darkMode ? 'bg-gradient-to-b from-[#050505] to-[#1a1a1d]' : 'bg-gradient-to-b from-[#1a1a1a] to-[#2a2a2d]'} p-1 [will-change:transform]`}>
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-10 items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
          darkMode={darkMode}>
          esc
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconBrightnessDown className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F1</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconBrightnessUp className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F2</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconTable className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F3</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconSearch className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F4</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconMicrophone className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F5</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconMoon className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F6</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconPlayerTrackPrev className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F7</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconPlayerSkipForward className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F8</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconPlayerTrackNext className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F9</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconVolume3 className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F10</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconVolume2 className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F11</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <IconVolume className="h-[6px] w-[6px]" />
          <span className="mt-1 inline-block">F12</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <div
            className={`h-4 w-4 rounded-full ${darkMode ? 'bg-gradient-to-b from-neutral-900 from-20% via-black via-50% to-neutral-900 to-95%' : 'bg-gradient-to-b from-neutral-700 from-20% via-neutral-800 via-50% to-neutral-700 to-95%'} p-px`}>
            <div className={`h-full w-full rounded-full ${darkMode ? 'bg-gradient-to-b from-gray-800 to-black' : 'bg-gradient-to-b from-gray-600 to-gray-800'}`} />
          </div>
        </KBtn>
      </div>
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn darkMode={darkMode}>
          <span className="block">~</span>
          <span className="mt-1 block">`</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">!</span>
          <span className="block">1</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">@</span>
          <span className="block">2</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">#</span>
          <span className="block">3</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">$</span>
          <span className="block">4</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">%</span>
          <span className="block">5</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">^</span>
          <span className="block">6</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">&</span>
          <span className="block">7</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">*</span>
          <span className="block">8</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">(</span>
          <span className="block">9</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">)</span>
          <span className="block">0</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">&mdash;</span>
          <span className="block">_</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">+</span>
          <span className="block"> = </span>
        </KBtn>
        <KBtn
          className="w-10 items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
          darkMode={darkMode}>
          delete
        </KBtn>
      </div>
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-10 items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
          darkMode={darkMode}>
          tab
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">Q</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">W</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">E</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">R</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">T</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">Y</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">U</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">I</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">O</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">P</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">{`{`}</span>
          <span className="block">{`[`}</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">{`}`}</span>
          <span className="block">{`]`}</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">{`|`}</span>
          <span className="block">{`\\`}</span>
        </KBtn>
      </div>
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-[2.8rem] items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
          darkMode={darkMode}>
          caps lock
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">A</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">S</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">D</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">F</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">G</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">H</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">J</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">K</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">L</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">{`:`}</span>
          <span className="block">{`;`}</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">{`"`}</span>
          <span className="block">{`'`}</span>
        </KBtn>
        <KBtn
          className="w-[2.85rem] items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
          darkMode={darkMode}>
          return
        </KBtn>
      </div>
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn
          className="w-[3.65rem] items-end justify-start pb-[2px] pl-[4px]"
          childrenClassName="items-start"
          darkMode={darkMode}>
          shift
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">Z</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">X</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">C</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">V</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">B</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">N</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">M</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">{`<`}</span>
          <span className="block">{`,`}</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">{`>`}</span>
          <span className="block">{`.`}</span>
        </KBtn>
        <KBtn darkMode={darkMode}>
          <span className="block">{`?`}</span>
          <span className="block">{`/`}</span>
        </KBtn>
        <KBtn
          className="w-[3.65rem] items-end justify-end pr-[4px] pb-[2px]"
          childrenClassName="items-end"
          darkMode={darkMode}>
          shift
        </KBtn>
      </div>
      <div className="mb-[2px] flex w-full shrink-0 gap-[2px]">
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]" darkMode={darkMode}>
          <div className="flex w-full justify-end pr-1">
            <span className="block">fn</span>
          </div>
          <div className="flex w-full justify-start pl-1">
            <IconWorld className="h-[6px] w-[6px]" />
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]" darkMode={darkMode}>
          <div className="flex w-full justify-end pr-1">
            <IconChevronUp className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">control</span>
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]" darkMode={darkMode}>
          <div className="flex w-full justify-end pr-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <KBtn className="w-8" childrenClassName="h-full justify-between py-[4px]" darkMode={darkMode}>
          <div className="flex w-full justify-end pr-1">
            <IconCommand className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn className="w-[8.2rem]" darkMode={darkMode}></KBtn>
        <KBtn className="w-8" childrenClassName="h-full justify-between py-[4px]" darkMode={darkMode}>
          <div className="flex w-full justify-start pl-1">
            <IconCommand className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">command</span>
          </div>
        </KBtn>
        <KBtn className="" childrenClassName="h-full justify-between py-[4px]" darkMode={darkMode}>
          <div className="flex w-full justify-start pl-1">
            <OptionKey className="h-[6px] w-[6px]" />
          </div>
          <div className="flex w-full justify-start pl-1">
            <span className="block">option</span>
          </div>
        </KBtn>
        <div
          className="mt-[2px] flex h-6 w-[4.9rem] flex-col items-center justify-end rounded-[4px] p-[0.5px]">
          <KBtn className="h-3 w-6" darkMode={darkMode}>
            <IconCaretUpFilled className="h-[6px] w-[6px]" />
          </KBtn>
          <div className="flex">
            <KBtn className="h-3 w-6" darkMode={darkMode}>
              <IconCaretLeftFilled className="h-[6px] w-[6px]" />
            </KBtn>
            <KBtn className="h-3 w-6" darkMode={darkMode}>
              <IconCaretDownFilled className="h-[6px] w-[6px]" />
            </KBtn>
            <KBtn className="h-3 w-6" darkMode={darkMode}>
              <IconCaretRightFilled className="h-[6px] w-[6px]" />
            </KBtn>
          </div>
        </div>
      </div>
    </div>
  );
};

export const KBtn = ({
  className,
  children,
  childrenClassName,
  backlit = true,
  darkMode = false
}) => {
  return (
    <div
      className={cn(
        "[transform:translateZ(0)] rounded-[4px] p-[0.5px] [will-change:transform]",
        backlit && (darkMode ? "bg-white/[0.15] shadow-xl shadow-white/10" : "bg-gray-400/[0.15] shadow-xl shadow-gray-500/10")
      )}>
      <div
        className={cn(
          "flex h-6 w-6 items-center justify-center rounded-[3.5px]",
          darkMode ? "bg-gradient-to-b from-[#0A090D] to-[#1a1a1d]" : "bg-gradient-to-b from-[#1a1a1a] to-[#2a2a2d]",
          className
        )}
        style={{
          boxShadow: darkMode 
            ? "0px -0.5px 2px 0 #0D0D0F inset, -0.5px 0px 2px 0 #0D0D0F inset"
            : "0px -0.5px 2px 0 #333 inset, -0.5px 0px 2px 0 #333 inset",
        }}>
        <div
          className={cn(
            "flex w-full flex-col items-center justify-center text-[5px]",
            darkMode ? "text-neutral-300" : "text-neutral-700",
            childrenClassName,
            backlit && (darkMode ? "text-white" : "text-gray-200")
          )}>
          {children}
        </div>
      </div>
    </div>
  );
};

export const SpeakerGrid = ({ darkMode = false }) => {
  return (
    <div
      className="mt-2 flex h-40 gap-[2px] px-[0.5px]"
      style={{
        backgroundImage: darkMode
          ? "radial-gradient(circle, #08080A 0.5px, transparent 0.5px)"
          : "radial-gradient(circle, #a0a0a0 0.5px, transparent 0.5px)",
        backgroundSize: "3px 3px",
      }}></div>
  );
};

export const OptionKey = ({
  className
}) => {
  return (
    <svg
      fill="none"
      version="1.1"
      id="icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      className={className}>
      <rect stroke="currentColor" strokeWidth={2} x="18" y="5" width="10" height="2" />
      <polygon
        stroke="currentColor"
        strokeWidth={2}
        points="10.6,5 4,5 4,7 9.4,7 18.4,27 28,27 28,25 19.6,25 " />
      <rect
        id="_Transparent_Rectangle_"
        className="st0"
        width="32"
        height="32"
        stroke="none" />
    </svg>
  );
};

const AceternityLogo = () => {
  return (
    <img src="/logo.jpg" className="h-8 w-8" alt="logo"/>
  );
};