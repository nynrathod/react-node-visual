import { useState, useRef, useEffect } from "react";

interface Option {
	value: string;
	label: string;
}

interface DropdownProps {
	label?: string;
	className?: string;
	options: Option[];
	value: string;
	onChange: (value: string) => void;
}

export function Dropdown({
	label,
	className = "",
	options,
	value,
	onChange,
}: DropdownProps) {
	const [isOpen, setIsOpen] = useState(false);
	const dropdownRef = useRef<HTMLDivElement>(null);

	const selectedOption = options.find((o) => o.value === value) || options[0];

	useEffect(() => {
		function handleClickOutside(event: MouseEvent) {
			if (
				dropdownRef.current &&
				!dropdownRef.current.contains(event.target as Node)
			) {
				setIsOpen(false);
			}
		}
		document.addEventListener("mousedown", handleClickOutside, {
			capture: true,
		});
		return () =>
			document.removeEventListener("mousedown", handleClickOutside, {
				capture: true,
			});
	}, []);

	const content = (
		<div className="relative nodrag nopan" ref={dropdownRef}>
			<button
				type="button"
				onClick={() => setIsOpen(!isOpen)}
				className="flex items-center justify-between w-full bg-[#111] border border-[#333] hover:border-[#555] rounded-sm px-3 py-1.5 text-sm text-zinc-200 outline-none focus:border-indigo-500 transition-colors">
				<span>{selectedOption?.label}</span>
				<svg
					className={`w-3 h-3 transition-transform text-zinc-500 ${isOpen ? "rotate-180" : ""}`}
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M19 9l-7 7-7-7"
					/>
				</svg>
			</button>

			{isOpen && (
				<div className="absolute z-50 w-full mt-1 bg-[#1a1a1c] border border-[#333] rounded-sm shadow-xl max-h-48 overflow-y-auto">
					{options.map((option) => (
						<button
							key={option.value}
							type="button"
							className={`w-full text-left px-3 py-2 text-sm transition-colors hover:bg-[#27272a] ${
								option.value === value
									? "bg-[#27272a] text-indigo-400 font-medium"
									: "text-zinc-300"
							}`}
							onClick={() => {
								onChange(option.value);
								setIsOpen(false);
							}}>
							{option.label}
						</button>
					))}
				</div>
			)}
		</div>
	);

	if (!label) return content;

	return (
		<label className={`block ${className}`}>
			<span className="text-xs text-zinc-400 mb-1.5 block">{label}</span>
			{content}
		</label>
	);
}
