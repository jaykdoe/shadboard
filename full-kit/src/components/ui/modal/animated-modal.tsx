/* eslint-disable @typescript-eslint/no-unused-vars */
import React, { JSX, SVGProps, Suspense, useState } from "react";
import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import PatternBackground from '@/components/BackgroundPattern';
import BackgroundColors from "@/components/BackgroundColors";
import { Button } from "@/components/ui/button";
import { ChevronLeft, ChevronRight, Settings, XCircle } from "lucide-react";
import ThemeSwitch from "@/components/toggle/theme-switch";

  // import DisplaySettingsCMDK from "@/components/cmdk/settings"

  const AnimatedModal = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSettings, setIsSettings] = useState(false);
    const [isAbout, setIsAbout] = useState(false);
    const [isHelp, setIsHelp] = useState(false);
    const [isFeedback, setIsFeedback] = useState(false);
    const [isTheme, setIsTheme] = useState(false);
    const [isColor, setIsColor] = useState(false);
    const [isPattern, setIsPattern] = useState(false);
    const [isBackground, setIsBackground] = useState(false);
    const [isModal, setIsModal] = useState(false);
    const [isModalSettings, setIsModalSettings] = useState(false);
    const [isModalAbout, setIsModalAbout] = useState(false);
    const [isModalHelp, setIsModalHelp] = useState(false);
    const [isModalFeedback, setIsModalFeedback] = useState(false);
    const [isModalTheme, setIsModalTheme] = useState(false);
    const [isModalColor, setIsModalColor] = useState(false);
    const [isModalPattern, setIsModalPattern] = useState(false);
    const [isModalBackground, setIsModalBackground] = useState(false);
    const [isModalClose, setIsModalClose] = useState(false);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isModalSettingsOpen, setIsModalSettingsOpen] = useState(false);
    const [isModalAboutOpen, setIsModalAboutOpen] = useState(false);
    const [isModalHelpOpen, setIsModalHelpOpen] = useState(false);
    const [isModalFeedbackOpen, setIsModalFeedbackOpen] = useState(false);
    const [isModalThemeOpen, setIsModalThemeOpen] = useState(false);
    const [isModalColorOpen, setIsModalColorOpen] = useState(false);
    const [isModalPatternOpen, setIsModalPatternOpen] = useState(false);
    const [isModalBackgroundOpen, setIsModalBackgroundOpen] = useState(false);
    const [isModalCloseOpen, setIsModalCloseOpen] = useState(false);
    const [isModalOpenClose, setIsModalOpenClose] = useState(false);
    const [isModalSettingsClose, setIsModalSettingsClose] = useState(false);
    const [isModalAboutClose, setIsModalAboutClose] = useState(false);
    const [isModalHelpClose, setIsModalHelpClose] = useState(false);
    const [isModalFeedbackClose, setIsModalFeedbackClose] = useState(false);
    const [isModalThemeClose, setIsModalThemeClose] = useState(false);
    const [isModalColorClose, setIsModalColorClose] = useState(false);
    const [isModalPatternClose, setIsModalPatternClose] = useState(false);
    const [isModalBackgroundClose, setIsModalBackgroundClose] = useState(false);

    const handleOpen = () => {
      setIsOpen(true);
    };
    const handleClose = () => {
      setIsOpen(false);
    };
    const handleSettings = () => {
      setIsSettings(true);
    };
    const handleAbout = () => {
      setIsAbout(true);
    };
    const handleHelp = () => {
      setIsHelp(true);
    };
    const handleFeedback = () => {
      setIsFeedback(true);
    };
    const handleTheme = () => {
      setIsTheme(true);
    };
    const handleColor = () => {
      setIsColor(true);
    };
    const handlePattern = () => {
      setIsPattern(true);
    };
    const handleBackground = () => {
      setIsBackground(true);
    };
    const handleModal = () => {
      setIsModal(true);
    };
    const handleModalSettings = () => {
      setIsModalSettings(true);
    };
    const handleModalAbout = () => {
      setIsModalAbout(true);
    };
    const handleModalHelp = () => {
      setIsModalHelp(true);
    };
    const handleModalFeedback = () => {
      setIsModalFeedback(true);
    };
    const handleModalTheme = () => {
      setIsModalTheme(true);
    };
    const handleModalColor = () => {
      setIsModalColor(true);
    };
    const handleModalPattern = () => {
      setIsModalPattern(true);
    };
    const handleModalBackground = () => {
      setIsModalBackground(true);
    };
    const handleModalClose = () => {
      setIsModalClose(true);
    };
    const handleModalOpen = () => {
      setIsModalOpen(true);
    };
    const handleModalSettingsOpen = () => {
      setIsModalSettingsOpen(true);
    };
    const handleModalAboutOpen = () => {
      setIsModalAboutOpen(true);
    };
    const handleModalHelpOpen = () => {
      setIsModalHelpOpen(true);
    };
    const handleModalFeedbackOpen = () => {
      setIsModalFeedbackOpen(true);
    };
    const handleModalThemeOpen = () => {
      setIsModalThemeOpen(true);
    };
    const handleModalColorOpen = () => {
      setIsModalColorOpen(true);
    };
    const handleModalPatternOpen = () => {
      setIsModalPatternOpen(true);
    };
    const handleModalBackgroundOpen = () => {
      setIsModalBackgroundOpen(true);
    };
    const handleModalCloseOpen = () => {
      setIsModalCloseOpen(true);
    };
    const handleModalOpenClose = () => {
      setIsModalOpenClose(true);
    };
    const handleModalSettingsClose = () => {
      setIsModalSettingsClose(true);
    };
    const handleModalAboutClose = () => {
      setIsModalAboutClose(true);
    };
    const handleModalHelpClose = () => {
      setIsModalHelpClose(true);
    };
    const handleModalFeedbackClose = () => {
      setIsModalFeedbackClose(true);
    };
    const handleModalThemeClose = () => {
      setIsModalThemeClose(true);
    };
    const handleModalColorClose = () => {
      setIsModalColorClose(true);
    };
    const handleModalPatternClose = () => {
      setIsModalPatternClose(true);
    };
    const handleModalBackgroundClose = () => {
      setIsModalBackgroundClose(true);
    };

    return (
      <>
        <Button variant="outline" className="w-24 h-12 text-lg bg-primary dark:bg-zinc-800" onClick={handleOpen}>Open</Button>
        <motion.div
          animate={isOpen ? "open" : "closed"}
          variants={{
            open: { opacity: 1, width: "30vw", height: "80vh", backgroundColor: "rgba(0, 0, 0, 0.5)", backdropFilter: "blur(5px)" },
            closed: { opacity: 0, width:0, height: 0 },
          }}
        >
          <Button variant="outline" onClick={handleSettings}>Settings</Button>
          <Button variant="outline" onClick={handleAbout}>About</Button>
          <Button variant="outline" onClick={handleHelp}>Help</Button>
          <Button variant="outline" onClick={handleFeedback}>Feedback</Button>
          <Button variant="outline" onClick={handleTheme}>Theme</Button>
          <Button onClick={handleColor}>Color</Button>
          <Button onClick={handlePattern}>Pattern</Button>
          <Button onClick={handleBackground}>Background</Button>
          <XCircle className="absolute top-2 right-2 hover:cursor-pointer text-4xl w-[48px] h-[48px] text-slate-400 hover:text-rose-500" onClick={handleClose} />
        </motion.div>
        <motion.div
          animate={isSettings ? "open" : "closed"}
          variants={{
            open: { opacity: 1 },
            closed: { opacity: 0 },
          }}
        >
          <Button onClick={handleModalSettings}>Settings</Button>
        </motion.div>
        <motion.div
          animate={isAbout ? "open" : "closed"}
          variants={{
            open: { opacity: 1 },
            closed: { opacity: 0 },
          }}
        >
          <Button onClick={handleModalAbout}>About</Button>
        </motion.div>
        <motion.div
          animate={isHelp ? "open" : "closed"}
          variants={{
            open: { opacity: 1 },
            closed: { opacity: 0 },
          }}
        >
          <Button onClick={handleModalHelp}>Help</Button>
        </motion.div>
        <motion.div
          animate={isFeedback ? "open" : "closed"}
          variants={{
            open: { opacity: 1 },
            closed: { opacity: 0 },
          }}
        >
          <Button onClick={handleModalFeedback}>Feedback</Button>
        </motion.div>
        <motion.div
          animate={isTheme ? "open" : "closed"}
          variants={{
            open: { opacity: 1 },
            closed: { opacity: 0 },
          }}
        >
          <Button onClick={handleModalTheme}>Theme</Button>
        </motion.div>
        <motion.div
          animate={isColor ? "open" : "closed"}
          variants={
            {
              open: { opacity: 1 },
              closed: { opacity: 0 },
            }
          }
        >

          <Button onClick={handleModalColor}>Color</Button>
        </motion.div>
        <motion.div
          animate={isPattern ? "open" : "closed"}
          variants={{
            open: { opacity: 1 },
            closed: { opacity: 0 },
          }}
        >

          <Button onClick={handleModalPattern}>Pattern</Button>
        </motion.div>
        <motion.div
          animate={isBackground ? "open" : "closed"}
          variants={{
            open: { opacity: 1 },
            closed: { opacity: 0 },
          }}
        >

          <Button onClick={handleModalBackground}>Background</Button>
          <motion.div
          animate={isOpen ? "open" : "closed"}
          variants={{
            open: { opacity: 1, width: "36px", height: "36px", backgroundColor: "rgba(255, 0, 0, 0.5)", backdropFilter: "blur(5px)" },
            closed: { opacity: 0, width:0, height: 0 },
          }}
        ><XCircle /></motion.div>
        </motion.div>
      </>
    );
  };
// Compare this snippet from components/toggle/theme-toggle.tsx:
// import React, { useEffect, useState } from "react";
//
// function ThemeSelector() {
//     const [theme, setTheme] = React.useState('light');
//     const toggleTheme = () => {
//       setTheme(theme === 'light' ? 'dark' : 'light');
//       localStorage.setItem("theme", theme);
//     };
//     // initially set the theme and "listen" for changes to apply them to the HTML tag
//     React.useEffect(() => {
//       document.querySelector('html')!.setAttribute('data-theme', theme);
//     }, [theme]);
//     return (
//     <div className="relative items-center h-8 align-middle bg-opacity-0 rounded-md cursor-pointer w-14 bg-primary">
//     <label className="flex items-center justify-center mx-auto my-auto rounded-md cursor-pointer bg-opacity-70 h-7 w-7 swap swap-rotate backdrop-blur-xl">
//     {/* this hidden checkbox controls the state */}
//     <input type="checkbox" onChange={toggleTheme} className="m-auto toggle toggle-primary" defaultChecked/>
//     {/* sun icon */}
//     <svg className="absolute w-8 h-8 fill-current swap-off scale-[0.4] ml-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M5.64,17l-.71.71a1,1,0,0,0,0,1.41,1,1,0,0,0,1.41,0l.71-.71A1,1,0,0,0,5.64,17ZM5,12a1,1,0,0,0-1-1H3a1,1,0,0,0,0,2H4A1,1,0,0,0,5,12Zm7-7a1,1,0,0,0,1-1V3a1,1,0,0,0-2,0V4A1,1,0,0,0,12,5ZM5.64,7.05a1,1,0,0,0,.7.29,1,1,0,0,0,.71-.29,1,1,0,0,0,0-1.41l-.71-.71A1,1,0,0,0,4.93,6.34Zm12,.29a1,1,0,0,0,.7-.29l.71-.71a1,1,0,1,0-1.41-1.41L17,5.64a1,1,0,0,0,0,1.41A1,1,0,0,0,17.66,7.34ZM21,11H20a1,1,0,0,0,0,2h1a1,1,0,0,0,0-2Zm-9,8a1,1,0,0,0-1,1v1a1,1,0,0,0,2,0V20A1,1,0,0,0,12,19ZM18.36,17A1,1,0,0,0,17,18.36l.71.71a1,1,0,0,0,1.41,0,1,1,0,0,0,0-1.41ZM12,6.5A5.5,5.5,0,1,0,17.5,12,5.51,5.51,0,0,0,12,6.5Zm0,9A3.5,3.5,0,1,1,15.5,12,3.5,3.5,0,0,1,12,15.5Z"/></svg>
//     {/* moon icon */}
//     <svg className="absolute w-8 h-8 fill-current swap-on scale-[0.4] mr-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24"><path d="M21.64,13a1,1,0,0,0-1.05-.14,8.05,8.05,0,0,1-3.37.73A8.15,8.15,0,0,1,9.08,5.49a8.59,8.59,0,0,1,.25-2A1,1,0,0,0,8,2.36,10.14,10.14,0,1,0,22,14.05,1,1,0,0,0,21.64,13Zm-9.5,6.69A8.14,8.14,0,0,1,7.08,5.22v.27A10.15,10.15,0,0,0,17.22,15.63a9.79,9.79,0,0,0,2.1-.22A8.11,8.11,0,0,1,12.14,19.73Z"/></svg>
//     </label>
//     </div>
//     );
//   }
//   export default ThemeSelector;
export default AnimatedModal;