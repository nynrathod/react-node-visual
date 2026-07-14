import { useState, useEffect } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { Dropdown } from "../ui/Dropdown";
import { Input } from "../ui/Input";
import { useStore } from "../../lib/store";

export function OutputNode({ id, data }: NodeProps) {
	const [name, setName] = useState(
		(data.outputName as string) ?? id.replace("customOutput-", "output_"),
	);
	const [type, setType] = useState((data.outputType as string) ?? "Text");
	const updateNodeField = useStore((s) => s.updateNodeField);

	useEffect(() => {
		updateNodeField(id, "outputName", name);
		updateNodeField(id, "outputType", type);
	}, [name, type, id, updateNodeField]);

	return (
		<BaseNode id={id} type="customOutput" inputs={[{ id: "value" }]}>
			<Input label="Name" value={name} onChange={setName} />
			<Dropdown
				label="Type"
				className="mt-4"
				options={[
					{ value: "Text", label: "Text" },
					{ value: "File", label: "Image" },
				]}
				value={type}
				onChange={setType}
			/>
		</BaseNode>
	);
}
