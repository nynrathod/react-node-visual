import type { InputHTMLAttributes } from "react";

interface InputProps extends Omit<
	InputHTMLAttributes<HTMLInputElement>,
	"onChange"
> {
	label?: string;
	onChange?: (value: string) => void;
}

export function Input({
	label,
	className = "",
	onChange,
	...props
}: InputProps) {
	return (
		<label className={`block ${className}`}>
			{label && (
				<span className="text-xs text-zinc-400 mb-1.5 block">
					{label}
				</span>
			)}
			<input
				className="nodrag nopan w-full bg-[#111] border border-[#333] hover:border-[#555] rounded-sm px-3 py-1.5 text-sm text-zinc-200 outline-none focus:border-indigo-500 transition-colors"
				onChange={
					onChange ? (e) => onChange(e.target.value) : undefined
				}
				{...props}
			/>
		</label>
	);
}
