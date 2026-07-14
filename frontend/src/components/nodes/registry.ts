import type { NodeTypes } from "@xyflow/react";
import { InputNode } from "./InputNode";
import { OutputNode } from "./OutputNode";
import { LLMNode } from "./LLMNode";
import { TextNode } from "./TextNode";
import { FilterNode } from "./FilterNode";
import { ApiNode } from "./ApiNode";
import { TimerNode } from "./TimerNode";
import { NoteNode } from "./NoteNode";
import { MergeNode } from "./MergeNode";

// Maps node type keys to their React components (consumed by ReactFlow)
export const nodeTypes: NodeTypes = {
	customInput: InputNode,
	llm: LLMNode,
	customOutput: OutputNode,
	text: TextNode,
	filter: FilterNode,
	api: ApiNode,
	timer: TimerNode,
	note: NoteNode,
	merge: MergeNode,
};

export const nodeConfig = {
	customInput: { type: "customInput", label: "Input", icon: "📥" },
	llm: { type: "llm", label: "LLM", icon: "🤖" },
	customOutput: { type: "customOutput", label: "Output", icon: "📤" },
	text: { type: "text", label: "Text", icon: "📝" },
	filter: { type: "filter", label: "Filter", icon: "🔀" },
	api: { type: "api", label: "API", icon: "🌐" },
	timer: { type: "timer", label: "Timer", icon: "⏱️" },
	note: { type: "note", label: "Note", icon: "📋" },
	merge: { type: "merge", label: "Merge", icon: "🔗" },
} as const;

export type NodeType = keyof typeof nodeConfig;

// Toolbar entries — drives DraggableNode rendering
export const nodeTypeList = Object.values(nodeConfig);
