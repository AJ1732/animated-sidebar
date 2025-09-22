import { motion, useAnimationControls } from "framer-motion";
import { useEffect } from "react";

interface Props {
  children: React.ReactNode;
  name: string;
  visible: boolean;
}

const linkVariants = {
  close: { opacity: 0 },
  open: { opacity: 100 },
};

const NavigationLink = ({ children, name, visible }: Props) => {
  const navControls = useAnimationControls();

  useEffect(() => {
    if (visible) {
      navControls.start("open");
    } else {
      navControls.start("close");
    }
  }, [visible]);

  return (
    <a
      href="#"
      className="flex cursor-pointer place-items-center gap-3 rounded stroke-neutral-400 stroke-[0.75] p-1 text-neutral-400 transition-colors duration-100 hover:bg-neutral-700/30 hover:stroke-neutral-100 hover:text-neutral-100"
    >
      {children}
      <motion.p
        initial="open"
        animate={navControls}
        variants={linkVariants}
        transition={{ duration: 0.5 }}
        className={`overflow-clip whitespace-nowrap font-poppins tracking-wide text-inherit`}
      >
        {name}
      </motion.p>
    </a>
  );
};

export default NavigationLink;
