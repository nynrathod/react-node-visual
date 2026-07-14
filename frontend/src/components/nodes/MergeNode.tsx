import { useState, useEffect } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { Dropdown } from "../ui/Dropdown";
import { useStore } from "../../lib/store";

export function MergeNode({ id, data }: NodeProps) {
	const [strategy, setStrategy] = useState(
		(data.strategy as string) ?? "Concat",
	);
	const updateNodeField = useStore((s) => s.updateNodeField);

	useEffect(() => {
		updateNodeField(id, "strategy", strategy);
	}, [strategy, id, updateNodeField]);

	return (
		<BaseNode
			id={id}
			type="merge"
			inputs={[
				{ id: "input1", label: "Input 1" },
				{ id: "input2", label: "Input 2" },
			]}
			outputs={[{ id: "output" }]}>
			<Dropdown
				label="Strategy"
				options={[
					{ value: "Concat", label: "Concat" },
					{ value: "Merge Fields", label: "Merge Fields" },
					{ value: "Take First", label: "Take First" },
				]}
				value={strategy}
				onChange={setStrategy}
			/>
		</BaseNode>
	);
}
