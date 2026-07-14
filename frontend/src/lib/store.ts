import { create } from "zustand";
import {
	addEdge,
	applyNodeChanges,
	applyEdgeChanges,
	MarkerType,
} from "@xyflow/react";
import type {
	Node,
	Edge,
	NodeChange,
	EdgeChange,
	Connection,
} from "@xyflow/react";

interface PipelineStore {
	nodes: Node[];
	edges: Edge[];
	nodeIDs: Record<string, number>;
	getNodeID: (type: string) => string;
	addNode: (node: Node) => void;
	onNodesChange: (changes: NodeChange[]) => void;
	onEdgesChange: (changes: EdgeChange[]) => void;
	onConnect: (connection: Connection) => void;
	updateNodeField: (
		nodeId: string,
		fieldName: string,
		fieldValue: unknown,
	) => void;
}

export const useStore = create<PipelineStore>((set, get) => ({
	nodes: [],
	edges: [],
	nodeIDs: {},

	getNodeID: (type) => {
		const ids = { ...get().nodeIDs };
		ids[type] = (ids[type] ?? 0) + 1;
		set({ nodeIDs: ids });
		return `${type}-${ids[type]}`;
	},

	addNode: (node) => set({ nodes: [...get().nodes, node] }),

	onNodesChange: (changes) =>
		set({ nodes: applyNodeChanges(changes, get().nodes) }),

	onEdgesChange: (changes) =>
		set({ edges: applyEdgeChanges(changes, get().edges) }),

	onConnect: (connection) =>
		set({
			edges: addEdge(
				{
					...connection,
					type: "smoothstep",
					animated: true,
					markerEnd: {
						type: MarkerType.Arrow,
						height: 20,
						width: 20,
					},
				},
				get().edges,
			),
		}),

	updateNodeField: (nodeId, fieldName, fieldValue) =>
		set({
			nodes: get().nodes.map((node) =>
				node.id === nodeId
					? {
							...node,
							data: { ...node.data, [fieldName]: fieldValue },
						}
					: node,
			),
		}),
}));
