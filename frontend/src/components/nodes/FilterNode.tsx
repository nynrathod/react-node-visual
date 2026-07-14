import { useState, useEffect } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { Dropdown } from "../ui/Dropdown";
import { useStore } from "../../lib/store";

export function FilterNode({ id, data }: NodeProps) {
	const [condition, setCondition] = useState(
		(data.condition as string) ?? "Contains",
	);
	const updateNodeField = useStore((s) => s.updateNodeField);

	useEffect(() => {
		updateNodeField(id, "condition", condition);
	}, [condition, id, updateNodeField]);

	return (
		<BaseNode
			id={id}
			type="filter"
			inputs={[{ id: "input" }]}
			outputs={[
				{ id: "pass", label: "pass" },
				{ id: "reject", label: "reject" },
			]}>
			<Dropdown
				label="Condition"
				options={[
					{ value: "Contains", label: "Contains" },
					{ value: "Equals", label: "Equals" },
					{ value: "Regex", label: "Regex Match" },
				]}
				value={condition}
				onChange={setCondition}
			/>
		</BaseNode>
	);
}
