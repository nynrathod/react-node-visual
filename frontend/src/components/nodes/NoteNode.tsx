import { useState, useEffect } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../../lib/store";

// Annotation-only node with no handles — demonstrates zero-handle flexibility.
export function NoteNode({ id, data }: NodeProps) {
	const [content, setContent] = useState((data.content as string) ?? "");
	const updateNodeField = useStore((s) => s.updateNodeField);

	useEffect(() => {
		updateNodeField(id, "content", content);
	}, [content, id, updateNodeField]);

	return (
		<BaseNode id={id} type="note">
			<textarea
				value={content}
				onChange={(e) => setContent(e.target.value)}
				rows={3}
				className="nodrag nopan w-full bg-[#111] border border-[#333] hover:border-[#555] rounded-sm px-3 py-2 text-sm text-zinc-200 outline-none focus:border-indigo-500 transition-colors"
				placeholder="Add a note..."
			/>
		</BaseNode>
	);
}
