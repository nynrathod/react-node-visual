interface Props {
	type: string;
	label: string;
	icon: string;
}

export function DraggableNode({ type, label, icon }: Props) {
	return (
		<div
			className="cursor-grab active:cursor-grabbing flex items-center gap-2 px-3 py-2 bg-zinc-800/80 border border-zinc-700/50 rounded-lg hover:bg-zinc-700/60 hover:border-zinc-600 transition-all select-none"
			onDragStart={(e) => {
				e.dataTransfer.setData(
					"application/reactflow",
					JSON.stringify({ nodeType: type }),
				);
				e.dataTransfer.effectAllowed = "move";
			}}
			draggable>
			<span className="text-sm">{icon}</span>
			<span className="text-xs font-medium text-zinc-300">{label}</span>
		</div>
	);
}
