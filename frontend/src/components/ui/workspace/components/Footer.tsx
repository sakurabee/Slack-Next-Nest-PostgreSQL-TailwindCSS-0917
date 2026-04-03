export default function Footer() {
  return (
    <div className="bg-[#fafafa] pb-[14px] text-[14px] shadow-[0_5px_15px_rgba(0,0,0,0.22)]">
      <a href="/auth/workspace/name" className="ml-[25px] pt-[18px] text-[17px] text-[#1264a3] hover:underline cursor-pointer mb-[4px]">
        Create a new workspace
      </a>
      <p className="ml-[25px] text-[17px] p-[7px]">
        Not seeing your workspace?{' '}
        <span className="text-[#1264a3] hover:underline cursor-pointer">
          Try a different email
        </span>
      </p>
    </div>
  );
}