import { useState, useMemo, useRef, useEffect } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { useStore } from "../../lib/store";

export function TextNode({ id, data }: NodeProps) {
	const [text, setText] = useState((data.text as string) ?? "");
	const textareaRef = useRef<HTMLTextAreaElement>(null);
	const updateNodeField = useStore((s) => s.updateNodeField);

	useEffect(() => {
		updateNodeField(id, "text", text);
	}, [text, id, updateNodeField]);

	// Extract unique {{variableName}} patterns as dynamic input handles
	const variables = useMemo(() => {
		const vars = new Set<string>();
		for (const m of text.matchAll(
			/\{\{\s*([a-zA-Z_$][a-zA-Z0-9_$]*)\s*\}\}/g,
		)) {
			vars.add(m[1]);
		}
		return [...vars];
	}, [text]);

	// Dynamic node width based on longest line
	const nodeWidth = useMemo(() => {
		const lines = text.split("\n");
		const maxLen = Math.max(...lines.map((l) => l.length), 25);
		return Math.min(maxLen * 8 + 16, 500);
	}, [text]);

	// Auto-grow height based on content
	useEffect(() => {
		if (textareaRef.current) {
			textareaRef.current.style.height = "auto";
			textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
		}
	}, [text]);

	return (
		<BaseNode
			id={id}
			type="text"
			inputs={variables.map((v) => ({ id: v, label: v }))}
			outputs={[{ id: "output" }]}>
			<textarea
				ref={textareaRef}
				value={text}
				onChange={(e) => setText(e.target.value)}
				style={{ width: `${nodeWidth}px` }}
				rows={1}
				className="nodrag nopan bg-[#111] border max-w-[350px] border-[#333] hover:border-[#555] rounded-sm px-3 py-2 text-sm text-zinc-200 outline-none focus:border-indigo-500 transition-colors resize-none overflow-hidden"
				placeholder="Type text... Use {{variable}} for handles"
			/>
		</BaseNode>
	);
}
