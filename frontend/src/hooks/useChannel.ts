import { ChannelContext } from '@/providers/channelProvider';
import { useContext } from 'react'

export const useChannel = () => {
  const context = useContext(ChannelContext);
  if (!context) {
    throw new Error("useChannel must be used inside ChannelProvider");
  }
  return context;
};
