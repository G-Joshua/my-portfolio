import { motion } from "framer-motion";

type TopicsProps = {
  topics: string[];
};

export function Topics({ topics }: TopicsProps) {
  if (!topics.length) {
    return <span className="badge">no topics</span>;
  }

  return (
    <>
      {topics.slice(0, 6).map((topic, index) => (
        <motion.span
          key={topic}
          className="badge"
          initial={{ opacity: 0, scale: 0.84 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ delay: index * 0.035 }}
        >
          {topic}
        </motion.span>
      ))}
    </>
  );
}
