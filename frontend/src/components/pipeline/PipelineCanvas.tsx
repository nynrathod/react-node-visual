import { useState, useCallback } from "react";
import type { DragEvent } from "react";
import {
	ReactFlow,
	Controls,
	Background,
	MiniMap,
	ConnectionLineType,
} from "@xyflow/react";
import type { ReactFlowInstance } from "@xyflow/react";
import { useShallow } from "zustand/react/shallow";
import { useStore } from "../../lib/store";
import { nodeTypes } from "../nodes/registry";

const GRID_SIZE = 20;

export function PipelineCanvas() {
	const [rfInstance, setRfInstance] = useState<ReactFlowInstance | null>(
		null,
	);

	const {
		nodes,
		edges,
		getNodeID,
		addNode,
		onNodesChange,
		onEdgesChange,
		onConnect,
	} = useStore(
		useShallow((s) => ({
			nodes: s.nodes,
			edges: s.edges,
			getNodeID: s.getNodeID,
			addNode: s.addNode,
			onNodesChange: s.onNodesChange,
			onEdgesChange: s.onEdgesChange,
			onConnect: s.onConnect,
		})),
	);

	const onDrop = useCallback(
		(e: DragEvent) => {
			e.preventDefault();
			if (!rfInstance) return;

			const raw = e.dataTransfer.getData("application/reactflow");
			if (!raw) return;

			const { nodeType } = JSON.parse(raw) as { nodeType: string };
			if (!nodeType) return;

			const position = rfInstance.screenToFlowPosition({
				x: e.clientX,
				y: e.clientY,
			});
			const nodeID = getNodeID(nodeType);

			addNode({
				id: nodeID,
				type: nodeType,
				position,
				data: { id: nodeID, nodeType },
			});
		},
		[rfInstance, getNodeID, addNode],
	);

	const onDragOver = useCallback((e: DragEvent) => {
		e.preventDefault();
		e.dataTransfer.dropEffect = "move";
	}, []);

	return (
		<div className="flex-1">
			<ReactFlow
				nodes={nodes}
				edges={edges}
				onNodesChange={onNodesChange}
				onEdgesChange={onEdgesChange}
				onConnect={onConnect}
				onDrop={onDrop}
				onDragOver={onDragOver}
				onInit={setRfInstance}
				nodeTypes={nodeTypes}
				snapGrid={[GRID_SIZE, GRID_SIZE]}
				connectionLineType={ConnectionLineType.SmoothStep}
				proOptions={{ hideAttribution: true }}
				defaultViewport={{ x: 0, y: 0, zoom: 1 }}
				deleteKeyCode={["Backspace", "Delete"]}>
				<Background gap={GRID_SIZE} color="#27272a" />
				<Controls />
				<MiniMap />
			</ReactFlow>
		</div>
	);
}
