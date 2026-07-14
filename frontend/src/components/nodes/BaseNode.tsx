import { Handle, Position } from "@xyflow/react";
import type { ReactNode } from "react";
import { nodeConfig, type NodeType } from "./registry";

export interface HandleDef {
	id: string;
	label?: string;
}

interface Props {
	id: string;
	type?: NodeType;
	label?: string;
	icon?: string;
	inputs?: HandleDef[];
	outputs?: HandleDef[];
	children?: ReactNode;
}

// Shared wrapper for all pipeline nodes: handles layout, header, and connection points.
export function BaseNode({
	id,
	type,
	label,
	icon,
	inputs = [],
	outputs = [],
	children,
}: Props) {
	const nodeLabel = type ? nodeConfig[type].label : label;
	const nodeIcon = type ? nodeConfig[type].icon : icon;

	return (
		<div className="relative bg-[#09090b] border border-[#27272a] rounded shadow-sm min-w-55 text-zinc-100 transition-all hover:border-[#3f3f46] hover:shadow-md">
			{/* Header */}
			<div className="flex items-center gap-2 px-3 py-2 border-b border-[#27272a] bg-[#111113]">
				<span className="text-sm bg-[#18181b] p-1 border border-[#27272a] rounded flex items-center justify-center">
					{nodeIcon}
				</span>
				<span className="text-[10px] font-bold text-zinc-300 tracking-widest uppercase">
					{nodeLabel}
				</span>
			</div>

			{/* Body */}
			<div className="py-2 flex flex-col gap-1">
				{/* Input handles */}
				{inputs.map((h) => (
					<div
						key={h.id}
						className="relative flex items-center px-3 min-h-5">
						<Handle
							type="target"
							position={Position.Left}
							id={`${id}-${h.id}`}
							className="w-2.5! h-2.5! bg-[#18181b]! border! border-[#52525b]! rounded! hover:bg-indigo-500! hover:border-indigo-400! hover:scale-125! transition-all"
						/>
						{h.label && (
							<span className="text-[10px] font-medium text-zinc-400">
								{h.label}
							</span>
						)}
					</div>
				))}

				{/* Children content */}
				{children && (
					<div className="px-3 py-1 space-y-3 relative z-10">
						{children}
					</div>
				)}

				{/* Output handles */}
				{outputs.map((h) => (
					<div
						key={h.id}
						className="relative flex items-center justify-end px-3 min-h-[20px]">
						{h.label && (
							<span className="text-[10px] font-medium text-zinc-400">
								{h.label}
							</span>
						)}
						<Handle
							type="source"
							position={Position.Right}
							id={`${id}-${h.id}`}
							className="w-2.5! h-2.5! bg-[#18181b]! border! border-[#52525b]! rounded! hover:bg-indigo-500! hover:border-indigo-400! hover:scale-125! transition-all"
						/>
					</div>
				))}
			</div>
		</div>
	);
}
