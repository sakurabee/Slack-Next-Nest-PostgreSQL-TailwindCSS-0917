type NoDataProps = {
    img_url: string;
    imgShow?: boolean;
    emptyTitle: string;
    emptyDesc: string;
    emptyDesc1?: string;
    emptyButton?: string;
    emptyLink?: string;
};

export function NoData({
    img_url,
    imgShow = true,
    emptyTitle,
    emptyDesc,
    emptyDesc1,
    emptyButton,
    emptyLink,
}: NoDataProps) {
    return (
        <div className="flex flex-col items-center justify-center text-center">
            {imgShow &&
                <div className="mb-5">
                    <img src={img_url} alt="no-data" className="w-40" />
                </div>
            }

            <p className="font-semibold text-gray-900 mb-1 text-[18px]">
                {emptyTitle}
            </p>

            <p className="text-sm text-black max-w-105">
                {emptyDesc}
            </p>

            {emptyDesc1 && (
                <p className="text-[15px] text-black max-w-105 my-5">
                    {emptyDesc1}
                </p>
            )}
            {emptyButton && (
                <button className="mt-3 px-3 py-1.5 border border-gray-300 cursor-pointer text-[15px] rounded-md text-black opacity-90 font-bold hover:bg-gray-100">
                    {emptyButton}
                </button>
            )}

            {emptyLink && (
                <button className="mt-3 text-[#1264A3] hover:underline text-sm">
                    {emptyLink}
                </button>
            )}
        </div>
    );
}