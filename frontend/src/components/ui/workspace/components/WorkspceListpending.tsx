import WorkspaceItempending from "./WorkspaceItempending";

export default function WorkspaceListpending() {
  return (
    <div className="h-[371px] px-6 py-5 ml-[10px]">
      <p className="text-[17px] p-[10px] ml-[10px] font-medium text-[#3d3838] fw-6 mb-4">
        Invited by Takumi Sakamoto on March 25, 2026
      </p>

      <div className=" divide-gray- ml-[20px] pr-[10px] mr-[10px] ">
        <WorkspaceItempending
          name="John Marker"
          members={0}
        />
      </div>
    </div>
  );
}