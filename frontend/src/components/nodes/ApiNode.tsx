import { useState, useEffect } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { Dropdown } from "../ui/Dropdown";
import { Input } from "../ui/Input";
import { useStore } from "../../lib/store";

export function ApiNode({ id, data }: NodeProps) {
	const [url, setUrl] = useState((data.url as string) ?? "");
	const [method, setMethod] = useState((data.method as string) ?? "GET");
	const updateNodeField = useStore((s) => s.updateNodeField);

	useEffect(() => {
		updateNodeField(id, "url", url);
		updateNodeField(id, "method", method);
	}, [url, method, id, updateNodeField]);

	return (
		<BaseNode
			id={id}
			type="api"
			inputs={[{ id: "trigger" }]}
			outputs={[{ id: "response" }]}>
			<Input
				label="URL"
				value={url}
				onChange={setUrl}
				placeholder="https://api.example.com"
			/>
			<Dropdown
				label="Method"
				className="mt-4"
				options={[
					{ value: "GET", label: "GET" },
					{ value: "POST", label: "POST" },
					{ value: "PUT", label: "PUT" },
					{ value: "DELETE", label: "DELETE" },
				]}
				value={method}
				onChange={setMethod}
			/>
		</BaseNode>
	);
}
