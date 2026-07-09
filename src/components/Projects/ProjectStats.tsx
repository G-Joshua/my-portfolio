"use client";

import { motion, useInView, useMotionValue, useSpring } from "framer-motion";
import { Code2, Github } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { GithubRepositoryStats } from "@/types/github";

function CountUp({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const motionValue = useMotionValue(0);
  const spring = useSpring(motionValue, { stiffness: 80, damping: 22 });
  const inView = useInView(ref, { once: true, margin: "-80px" });

  useEffect(() => {
    if (inView) motionValue.set(value);
  }, [inView, motionValue, value]);

  useEffect(() => {
    return spring.on("change", (latest) => {
      if (ref.current) ref.current.textContent = Math.round(latest).toLocaleString();
    });
  }, [spring]);

  return <span ref={ref}>0</span>;
}

type ProjectStatsProps = {
  stats: GithubRepositoryStats;
};

export function ProjectStats({ stats }: ProjectStatsProps) {
  const [mostUsedLanguage, setMostUsedLanguage] = useState("N/A");

  useEffect(() => {
    setMostUsedLanguage(stats.mostUsedLanguage);
  }, [stats.mostUsedLanguage]);

  const items = [
    { label: "Public Repositories", value: stats.totalRepos, icon: Github },
    { label: "Languages Used", value: stats.languagesUsed, icon: Code2 }
  ];

  return (
    <div className="github-stats">
      {items.map((item) => {
        const Icon = item.icon;
        return (
          <motion.div
            key={item.label}
            className="glass-tile"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <Icon className="mb-4 h-5 w-5 text-electric" />
            <div className="font-display text-3xl font-bold text-white">
              <CountUp value={item.value} />
            </div>
            <p className="mt-1 text-sm text-mist">{item.label}</p>
          </motion.div>
        );
      })}
      <motion.div
        className="glass-tile"
        initial={{ opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <Code2 className="mb-4 h-5 w-5 text-electric" />
        <div className="font-display text-3xl font-bold text-white">{mostUsedLanguage}</div>
        <p className="mt-1 text-sm text-mist">Most Used Language</p>
      </motion.div>
    </div>
  );
}
