import WorkspaceItem from "./WorkspaceItem";

export default function WorkspaceList() {
  return (
    <div className="h-[371px] px-6 py-5 ml-[10px]">
      <p className="text-[17px] p-[10px] ml-[10px] font-medium text-[#3d3838] fw-6 mb-4">
        Ready to launch
      </p>

      <div className=" divide-gray- ml-[10px] pr-[10px] mr-[10px]">
        <WorkspaceItem
          name="New Workspace"
          members={0}
        />

        <WorkspaceItem
          name="2-MS"
          members={12}
        />
        <WorkspaceItem
          name="New Workspace"
          members={0}
        />

        <WorkspaceItem
          name="2-MS"
          members={12}
        />
      </div>
    </div>
  );
}