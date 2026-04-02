import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function MenuIcon(props: { class: string, iconName: any, text: string }) {
    return (
        <>
            <div className="flex flex-col justify-center items-center gap-[3px] cursor-pointer">
                <div className={props.class}>
                    <FontAwesomeIcon icon={props.iconName} className="w-[20px] h-[20px] hover:w-[23px] hover:h-[23px]" />
                </div>
                <div className="text-[13px]">{props.text}</div>
            </div>
        </>
    );
}