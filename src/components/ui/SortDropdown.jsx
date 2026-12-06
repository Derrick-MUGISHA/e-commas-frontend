
import { useEffect, useRef, useState } from "react";
import {
    SlidersHorizontal,
    ChevronDown,
    Sparkles,
    ArrowDownNarrowWide,
    ArrowDownWideNarrow,
    Check
} from "lucide-react";

const sortOptions = [
    {
        value: "newest",
        label: "Newest first",
        description: "Recently added products",
        icon: Sparkles
    },
    {
        value: "lowest",
        label: "Lowest price",
        description: "Price: low to high",
        icon: ArrowDownNarrowWide
    },
    {
        value: "highest",
        label: "Highest price",
        description: "Price: high to low",
        icon: ArrowDownWideNarrow
    }
];

export default function SortDropdown({ value, onChange }) {

    const [isOpen, setIsOpen] = useState(false);
    const dropdownRef = useRef(null);
    const triggerRef = useRef(null);

    const selectedOption =
        sortOptions.find((option) => option.value === value)
        || sortOptions[0];

    // Close when clicking outside the dropdown.
    useEffect(() => {
        if (!isOpen) return;

        function handleClickOutside(event) {
            if (!dropdownRef.current?.contains(event.target)) {
                setIsOpen(false);
            }
        }

        function handleEscape(event) {
            if (event.key === "Escape") {
                setIsOpen(false);
                triggerRef.current?.focus();
            }
        }

        document.addEventListener("pointerdown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);

        return () => {
            document.removeEventListener(
                "pointerdown",
                handleClickOutside
            );

            document.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, [isOpen]);

    function handleSelect(option) {
        onChange(option.value);
        setIsOpen(false);
        triggerRef.current?.focus();
    }

    return (
        <div
            ref={dropdownRef}
            className="relative z-30 w-full sm:w-64"
            onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                    setIsOpen(false);
                }
            }}
        >

            {/* Dropdown Trigger */}
            <button
                ref={triggerRef}
                type="button"
                onClick={() => setIsOpen((prev) => !prev)}
                aria-expanded={isOpen}
                aria-label={`Sort products: ${selectedOption.label}`}
                className={`
                    group flex w-full cursor-pointer
                    items-center gap-3 rounded-2xl
                    border bg-white/80 p-2.5
                    text-left backdrop-blur-2xl
                    shadow-sm shadow-emerald-900/5
                    transition-all duration-300
                    hover:border-green-400/60
                    hover:shadow-md
                    focus-visible:ring-2
                    focus-visible:ring-green-500
                    focus-visible:outline-none
                    ${isOpen
                        ? "border-green-400 ring-4 ring-green-400/10"
                        : "border-green-200/70"
                    }
                `}
            >

                {/* Liquid Glass Icon */}
                <span className="
                    relative flex size-11 shrink-0
                    items-center justify-center
                    overflow-hidden rounded-xl
                    border border-white/80
                    bg-linear-to-br
                    from-green-100 to-emerald-200
                    text-emerald-700
                    shadow-inner shadow-white/50
                ">
                    <span className="
                        pointer-events-none absolute
                        inset-x-1 top-1 h-1/2
                        rounded-lg bg-linear-to-b
                        from-white/80 to-transparent
                    " />

                    <SlidersHorizontal
                        size={20}
                        strokeWidth={1.8}
                        className="relative"
                        aria-hidden="true"
                    />
                </span>

                {/* Selected Option */}
                <span className="flex min-w-0 flex-1 flex-col">
                    <span className="
                        text-[10px] font-semibold
                        uppercase tracking-widest
                        text-emerald-600/70
                    ">
                        Sort by
                    </span>

                    <span className="
                        truncate text-sm font-bold
                        text-emerald-950
                    ">
                        {selectedOption.label}
                    </span>
                </span>

                {/* Animated Chevron */}
                <ChevronDown
                    size={18}
                    aria-hidden="true"
                    className={`
                        mr-1 shrink-0 text-emerald-600
                        motion-safe:transition-transform
                        motion-safe:duration-300
                        ${isOpen ? "rotate-180" : "rotate-0"}
                    `}
                />

            </button>

            {/* Dropdown Panel */}
            {isOpen && (
                <div className="
                    absolute right-0 top-full z-50
                    mt-3 w-full sm:min-w-72
                    overflow-hidden rounded-2xl
                    border border-green-200/70
                    bg-linear-to-br
                    from-white/95 via-white/90
                    to-green-50/95
                    p-2 shadow-xl shadow-emerald-950/15
                    backdrop-blur-3xl
                    dropdown-enter
                ">

                    {/* Menu Header */}
                    <div className="
                        mb-1 border-b border-green-100
                        px-3 pb-3 pt-2
                    ">
                        <p className="
                            text-[10px] font-bold uppercase
                            tracking-[0.2em] text-emerald-600/70
                        ">
                            Sort products by
                        </p>
                    </div>

                    {/* Sorting Options */}
                    <div
                        role="group"
                        aria-label="Sorting options"
                        className="flex flex-col gap-1"
                    >

                        {sortOptions.map((option) => {
                            const Icon = option.icon;
                            const isSelected = value === option.value;

                            return (
                                <button
                                    key={option.value}
                                    type="button"
                                    aria-pressed={isSelected}
                                    onClick={() => handleSelect(option)}
                                    className={`
                                        group flex w-full cursor-pointer
                                        items-center gap-3 rounded-xl
                                        border p-3 text-left
                                        transition-all duration-200
                                        focus-visible:outline-2
                                        focus-visible:outline-emerald-600
                                        ${isSelected
                                            ? "border-green-300/60 bg-green-100/70 shadow-inner shadow-green-900/5"
                                            : "border-transparent hover:border-green-200/50 hover:bg-green-50"
                                        }
                                    `}
                                >

                                    {/* Option Icon */}
                                    <span className={`
                                        relative flex size-10 shrink-0
                                        items-center justify-center
                                        overflow-hidden rounded-xl
                                        transition-all duration-200
                                        ${isSelected
                                            ? "border border-white/60 bg-linear-to-br from-green-400 to-emerald-700 text-white shadow-md shadow-green-500/20"
                                            : "border border-green-100 bg-green-50 text-emerald-600"
                                        }
                                    `}>

                                        {isSelected && (
                                            <span className="
                                                pointer-events-none absolute
                                                inset-x-1 top-1 h-1/2
                                                rounded-lg bg-linear-to-b
                                                from-white/40 to-transparent
                                            " />
                                        )}

                                        <Icon
                                            size={19}
                                            strokeWidth={1.8}
                                            className="relative"
                                            aria-hidden="true"
                                        />
                                    </span>

                                    {/* Option Details */}
                                    <span className="
                                        flex min-w-0 flex-1 flex-col gap-1
                                    ">
                                        <span className={`
                                            text-sm font-semibold
                                            ${isSelected
                                                ? "text-emerald-800"
                                                : "text-emerald-950"
                                            }
                                        `}>
                                            {option.label}
                                        </span>

                                        <span className="
                                            text-[11px] leading-tight
                                            text-emerald-900/55
                                        ">
                                            {option.description}
                                        </span>
                                    </span>

                                    {/* Selected Indicator */}
                                    {isSelected && (
                                        <span className="
                                            flex size-6 shrink-0
                                            items-center justify-center
                                            rounded-full bg-emerald-600
                                            text-white
                                        ">
                                            <Check
                                                size={14}
                                                strokeWidth={2.5}
                                                aria-hidden="true"
                                            />
                                        </span>
                                    )}

                                </button>
                            );
                        })}

                    </div>

                </div>
            )}

        </div>
    );
}
