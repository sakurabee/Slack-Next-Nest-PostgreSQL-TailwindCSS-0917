import Header from "./Header";
import Card from "./Card";

export default function WorkspacePage() {
  return (
    <div className="w-[920px] work-main">
      <Header />

      <div className="max-w-[1120px]  mx-auto -mt-14 px-4">
        <Card />
      </div>
    </div>
  );
}