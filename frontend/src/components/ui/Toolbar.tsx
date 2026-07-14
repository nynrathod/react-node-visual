import { DraggableNode } from "./DraggableNode";
import { nodeTypeList } from "../nodes/registry";

export function PipelineToolbar() {
	return (
		<div className="flex items-center gap-2 px-4 py-3 border-b border-zinc-800/80 bg-zinc-950/90 backdrop-blur-sm">
			<span className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mr-2">
				Nodes
			</span>
			{nodeTypeList.map((n) => (
				<DraggableNode
					key={n.type}
					type={n.type}
					label={n.label}
					icon={n.icon}
				/>
			))}
		</div>
	);
}
