'use client'

// @author: jjs

import { useState } from "react";
import { useChannel } from "@/hooks/useChannel";
import { SectionHeader } from "./ChatChannelList/SectionHeader";

type Key = "channels" | "dms";
type Props = { setOpen: () => {} };

const ChatChannelList = ({ setOpen }: Props) => {
  const [hover, setHover] = useState<Key | null>(null);

  return (
    <section>
      {(["channels", "dms"] as Key[]).map((key) => (
        <div key={key}>
          <SectionHeader
            sectionKey={key}
            isHovered={hover === key}
            onMouseEnter={() => setHover(key)}
            onMouseLeave={() => setHover(null)}
            onPlusClick={setOpen}
          />
        </div>
      ))}
    </section>
  );
};

export default ChatChannelList;
