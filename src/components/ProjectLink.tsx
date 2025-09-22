import { motion, useAnimationControls } from "framer-motion";
import { ChevronRightIcon } from "@heroicons/react/24/outline";
import { useEffect } from "react";

interface Props {
  children: React.ReactNode;
  name: string;
  visible: boolean;
  setSelectedProject: (val: string | null) => void;
}

const linkVariants = {
  close: { opacity: 0 },
  open: { opacity: 100 },
};

const ProjectLink = ({
  children,
  name,
  visible,
  setSelectedProject,
}: Props) => {
  const navControls = useAnimationControls();

  useEffect(() => {
    if (visible) {
      navControls.start("open");
    } else {
      navControls.start("close");
    }
  }, [visible]);

  const handleClick = () => {
    setSelectedProject(null);
    setTimeout(() => {
      setSelectedProject(name);
    }, 250);
  };

  return (
    <a
      href="#"
      onClick={handleClick}
      className="flex cursor-pointer place-items-center gap-3 rounded stroke-neutral-400 stroke-[0.75] p-1 text-neutral-400 transition-colors duration-100 hover:bg-neutral-700/30 hover:stroke-neutral-100 hover:text-neutral-100"
    >
      {children}
      <div className="flex w-full place-items-center justify-between overflow-clip">
        <p className="truncate whitespace-nowrap tracking-wide text-inherit">
          {name}
        </p>
        <motion.span
          initial="open"
          animate={navControls}
          variants={linkVariants}
          transition={{ duration: 0.5 }}
        >
          <ChevronRightIcon className="w-8 min-w-8 stroke-inherit stroke-[0.75]" />
        </motion.span>
      </div>
    </a>
  );
};
export default ProjectLink;
