import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";

export function LLMNode({ id }: NodeProps) {
	return (
		<BaseNode
			id={id}
			type="llm"
			inputs={[
				{ id: "system", label: "system" },
				{ id: "prompt", label: "prompt" },
			]}
			outputs={[{ id: "response" }]}
		/>
	);
}
