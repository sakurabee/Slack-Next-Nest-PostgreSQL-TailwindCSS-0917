"use client";

interface FilterOption { label: string; sublabel?: string }
interface SortOption { label: string }

const filterOptions: FilterOption[] = [
    { label: "Active only", sublabel: "New activity within the last 30 days" },
    { label: "Unreads" },
    { label: "Mentions" },
    { label: "All" },
];

const sortOptions: SortOption[] = [
    { label: "A-Z" },
    { label: "Recency" },
    { label: "Priority" },
];

interface Props {
    selectedFilter: string;
    selectedSort: string;
    onFilterChange: (label: string) => void;
    onSortChange: (label: string) => void;
    onMouseEnter: () => void;
    onMouseLeave: () => void;
}

export function FilterSortSubmenu({ selectedFilter, selectedSort, onFilterChange, onSortChange, onMouseEnter, onMouseLeave }: Props) {
    return (
        <div
            className="absolute left-[100%] top-0 w-[280px] h-[305px] rounded-[8px] border border-[#cfcfcf] bg-white shadow-lg z-50"
            onMouseEnter={onMouseEnter}
            onMouseLeave={onMouseLeave}
        >
            <div className="px-6 pt-4 text-[14px] text-[#222] opacity-70">Filter conversations by:</div>
            {filterOptions.map((item) => {
                const isActive = selectedFilter === item.label;
                return (
                    <button key={item.label} onClick={() => onFilterChange(item.label)}
                        className={`w-full flex items-start gap-2 py-0.5 text-left text-[15px] hover:bg-[#1264a3] hover:text-white ${isActive ? "text-[#1264a3] font-medium" : "text-[#222]"}`}>
                        <span className="w-4 flex justify-center">{isActive && "✓"}</span>
                        <div>
                            <div>{item.label}</div>
                            {item.sublabel && <div className="text-xs opacity-85">{item.sublabel}</div>}
                        </div>
                    </button>
                );
            })}
            <div className="border-t my-2 border-[#cfcfcf]" />
            <div className="px-4 py-2 text-sm text-gray-500">Sort conversations by:</div>
            {sortOptions.map((item) => {
                const isActive = selectedSort === item.label;
                return (
                    <button key={item.label} onClick={() => onSortChange(item.label)}
                        className={`w-full flex items-center gap-2 py-0.5 text-left text-[15px] hover:bg-[#1264a3] hover:text-white ${isActive ? "text-[#1264a3] font-medium" : "text-[#222]"}`}>
                        <span className="w-4 flex justify-center">{isActive && "✓"}</span>
                        <span>{item.label}</span>
                    </button>
                );
            })}
        </div>
    );
}
