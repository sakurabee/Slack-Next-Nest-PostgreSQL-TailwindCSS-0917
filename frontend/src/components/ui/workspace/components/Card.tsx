import Tabs from "./Tabs";
import WorkspaceList from "./WorkspaceList";
import Footer from "./Footer";
import WorkspaceListpending from "./WorkspceListpending";
import { useState } from "react";

export default function Card() {

  const [page, setPage] = useState(true);
  const pageNav = (v:boolean) => {setPage(v)}

  return (
    <div className="h-[515px] bg-[white] ml-[10px] rounded-[20px] border-gray-700 shadow-[0_2px_15px_rgba(0,0,0,0.42)] overflow-hidden">
      <Tabs pageNav={pageNav}/>
      {page === true? <WorkspaceList  />:
      <WorkspaceListpending />}
      <Footer />
    </div>
  );
}