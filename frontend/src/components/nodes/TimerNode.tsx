import { useState, useEffect } from "react";
import type { NodeProps } from "@xyflow/react";
import { BaseNode } from "./BaseNode";
import { Input } from "../ui/Input";
import { useStore } from "../../lib/store";

export function TimerNode({ id, data }: NodeProps) {
	const [delay, setDelay] = useState(
		typeof data.delay === "number" ? data.delay : 1000,
	);
	const updateNodeField = useStore((s) => s.updateNodeField);

	useEffect(() => {
		updateNodeField(id, "delay", delay);
	}, [delay, id, updateNodeField]);

	return (
		<BaseNode
			id={id}
			type="timer"
			inputs={[{ id: "trigger" }]}
			outputs={[{ id: "done" }]}>
			<Input
				type="number"
				label="Delay (ms)"
				value={delay}
				onChange={(val) => setDelay(Number(val))}
				min={0}
				step={100}
			/>
		</BaseNode>
	);
}
