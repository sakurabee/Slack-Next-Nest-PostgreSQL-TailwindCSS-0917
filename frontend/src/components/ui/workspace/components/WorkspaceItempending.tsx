import { ArrowRight } from "lucide-react";
import Avatar from '../../iconbar/components/avatar';
import iconbar_avatar from '../../assets/dm_avatar1.png';


export default function WorkspaceItempending({
  name,
  members,
  showLastActive,
}: {
  name: string;
  members: number;
  showLastActive?: boolean;
}) {
  return (
    <div className="group work-group flex items-center justify-between px-2 py-[14px] cursor-pointer rounded-[10px] hover:bg-[#eee] transition">
      <div className="flex items-center gap-4">

        {/* Logo */}
        <div className="w-[55px] h-[55px] rounded-[10px] bg-gradient-to-br from-pink-500 to-blue-400">
          <img src="/workspace-avatar.png" alt="This is a avatar." width={"100%"} className="bt-rd-2" />
        </div>

        <div className="flex flex-col ml-[10px]">
          <span className="text-[18px] fw-6 font-medium text-gray-900 leading-none">
            {name}
          </span>

          <div className="flex items-center gap-2 mt-[4px] text-[13px] text-gray-500 leading-none">
            {/* {members > 0 ? ( */}
            <>
              <div className="flex -space-x-[6px] ml-[10px]">
                {[4].map(i => (
                  <img
                    key={i}
                    src={`https://i.pravatar.cc/40?img=${i}`}
                    className="w-[30px] h-[30px] rounded-[10px] border-3 border-[white] ml-[-10px]"
                  />
                ))}
              </div>
              <span className="ml-[10px] text-[#555]">{members} members</span>
            </>
          </div>
        </div>
      </div>
      <button className="ab-3 taps font-medium cursor-pointer mr-[25px] text-[18px] bg-[#fff]">
        Join
      </button>
    </div>
  );
}
