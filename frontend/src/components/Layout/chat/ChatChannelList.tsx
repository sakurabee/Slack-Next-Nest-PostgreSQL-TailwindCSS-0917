'use client'

// @author: jjs

import channels from "@/temp/channels";
import Image from "next/image";
import { useState } from "react";
import Channel from "@/types/channel";
import User from "@/types/user";
import { useChannel } from "@/hooks/useChannel";
import { lato } from "@/lib/fonts"

type Key = "channels" | "dms";
type Props = {
  setOpen: () => {};
};

const ChatChannelList = ({setOpen}:Props) => {

  const channels = useChannel().channels;
  
  const [hover, setHover] = useState<Key | null>(null);
  const [selected, setSelected] = useState<{ type: Key; index: number } | null>(null,);
  // const grouped: Record<Key, Channel[]> = {
  //   channels: channels.filter((channel) => !channel.isDM),
  //   dms: channels.filter((channel) => channel.isDM),
  // };

  // const getUser = (channels: Channel): User | undefined =>
  //   channels.channelMembers.find(
  //     (member) => member.username !== channel.creator.username,
  //   );

  const icon = (status?: User["status"]) =>
    status === "normal"
      ? "/noti-normal.svg"
      : status === "idle"
        ? "/noti-idle.svg"
        : "/noti-stop.svg";

  return (
    <section>
      {(["channels", "dms"] as Key[]).map((key) => (
        <div key={key}>
          <div
            className={`v-center justify-between h-7 item-hover px-1 cursor-pointer`}
            onMouseEnter={() => setHover(key)}
            onMouseLeave={() => setHover(null)}
          >
            <div
              className="v-center flex-1"
            >
              <Image
                width={8}
                height={8}
                className={`fa-size mr-2 ${hover === key}`}
                onClick={() =>
                setOpen()
              }
                src={
                  hover === key
                    ? "/faCollapse.svg"
                    : key === "channels"
                      ? "/faChannels.svg"
                      : "/faDirectMsgs.svg"
                }
                alt={key}
              />
              <span>{key === "channels" ? "Channels" : "Direct messages"}</span>
            </div>

            {hover === key && (
              <div className="v-center gap-2">
                <button className="channel-action">
                  <Image
                    width={16}
                    height={16}
                    className="fa-size"
                    src="/faPlus.svg"
                    alt="add"
                    onClick={() =>
                  setOpen()
                }
                  />
                </button>
                <div className="channel-action">
                  <Image
                    width={16}
                    height={16}
                    className="fa-size rotate-90"
                    src="/icons/threedots.svg"
                    alt="more"
                  />
                </div>
              </div>
            )}
          </div>

          {/* {
            grouped[key].map((item, index) => {
              const user = key === "dms" ? getUser(item) : undefined;

              return (
                <div
                  key={index}
                  className={`v-center h-7 px-1 pl-5 cursor-pointer item-hover ${selected?.type === key && selected.index === index
                      ? "selected"
                      : ""
                    }`}
                  onClick={() => setSelected({ type: key, index: index })}
                >
                  {key === "dms" ? (
                    <div className="relative">
                      <Image
                        width={8}
                        height={8}
                        className="fa-size mr-2 rounded-sm"
                        src={user?.avatar || "/user.png"}
                        alt=""
                      />
                      <Image
                        width={8}
                        height={8}
                        className="fa-size status-position"
                        src={icon(user?.status)}
                        alt=""
                      />
                    </div>
                  ) : (
                    <Image
                      width={8}
                      height={8}
                      className="fa-size mr-2"
                      src="/faChannel.svg"
                      alt=""
                    />
                  )}

                  <span className="truncate min-w-0">
                    {key === "dms" ? user?.displayName : item.channelName}
                  </span>
                </div>
              );
            })} */}
        </div>
      ))}
    </section>
  );
};

export default ChatChannelList;
