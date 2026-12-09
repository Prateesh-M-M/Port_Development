import { motion } from "framer-motion";

interface AnimatedSectionHeadingProps {
  children: React.ReactNode;
  className?: string;
}

export const AnimatedSectionHeading = ({
  children,
  className = "",
}: AnimatedSectionHeadingProps) => {
  return (
    <motion.span
      className={`inline-block bg-clip-text text-transparent ${className}`}
      style={{
        backgroundImage:
          "linear-gradient(90deg, #FF5C6C 0%, #FF7892 25%, #F28BAA 45%, #D94F78 65%, #FF5C6C 100%)",
        backgroundSize: "200% auto",
      }}
      animate={{ backgroundPosition: ["0% 50%", "200% 50%"] }}
      transition={{
        duration: 6,
        ease: "linear",
        repeat: Infinity,
      }}
    >
      {children}
    </motion.span>
  );
};