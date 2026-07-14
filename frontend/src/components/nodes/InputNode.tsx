import { useState, useEffect } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { Dropdown } from "../ui/Dropdown";
import { Input } from "../ui/Input";
import { useStore } from "../../lib/store";

export function InputNode({ id, data }: NodeProps) {
	const [name, setName] = useState(
		(data.inputName as string) ?? id.replace("customInput-", "input_"),
	);
	const [type, setType] = useState((data.inputType as string) ?? "Text");
	const updateNodeField = useStore((s) => s.updateNodeField);

	useEffect(() => {
		updateNodeField(id, "inputName", name);
		updateNodeField(id, "inputType", type);
	}, [name, type, id, updateNodeField]);

	return (
		<BaseNode id={id} type="customInput" outputs={[{ id: "value" }]}>
			<Input label="Name" value={name} onChange={setName} />
			<Dropdown
				label="Type"
				className="mt-4"
				options={[
					{ value: "Text", label: "Text" },
					{ value: "File", label: "File" },
				]}
				value={type}
				onChange={setType}
			/>
		</BaseNode>
	);
}
