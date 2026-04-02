export default function Header() {
  return (
    <div className="text-white px-6 py-6">
      <div className="flex items-center gap-3">
        <div className="grid grid-cols-2 gap-[4px]">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="w-[6px] h-[6px] bg-white rounded-[2px]" />
          ))}
        </div>
        <div className="flex alignitem gap-[10px] pb-[20px]">
          <img src="/workspace-avatar1.png" alt="This is a avatar." width={"19px"} height={"24px"} className="bt-rd-2" />
          <p className="text-[#fff] fw-6 text-[19px]">My workspaces</p>
        </div>
      </div>
    </div>
  );
}
