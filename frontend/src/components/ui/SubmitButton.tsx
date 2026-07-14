import { toast } from "sonner";
import { useStore } from "../../lib/store";
import { http } from "../../lib/http";
import { PipelineParseResponseSchema } from "../../types/pipeline";

export function SubmitButton() {
	const nodes = useStore((s) => s.nodes);
	const edges = useStore((s) => s.edges);

	const handleSubmit = async () => {
		// Validation Engine
		if (nodes.length === 0) {
			return toast.error("Validation Error", {
				description: "Cannot submit an empty pipeline.",
			});
		}

		for (const node of nodes) {
			// 1. Empty Data Check: Ensure no required fields are empty (strings)
			for (const [key, val] of Object.entries(node.data || {})) {
				if (typeof val === "string" && val.trim() === "") {
					return toast.error("Validation Error", {
						description: `Node ${node.id} (${node.type}) has an empty/missing field: "${key}". Please fill it out.`,
					});
				}
			}
		}

		// 2. connector & Topology Check:
		// ensure nodes other than Note are connected if there are multiple nodes.
		const connectedNodeIds = new Set(
			edges.flatMap((e) => [e.source, e.target]),
		);
		for (const node of nodes) {
			if (
				nodes.length > 1 &&
				!connectedNodeIds.has(node.id) &&
				node.type !== "note"
			) {
				return toast.error("Validation Error", {
					description: `Node ${node.id} (${node.type}) is completely isolated. Please connect it to the pipeline.`,
				});
			}
		}

		// 3. type Combination Check:
		// prevent illogical connections
		const nodeMap = new Map(nodes.map((n) => [n.id, n]));
		for (const edge of edges) {
			const sourceNode = nodeMap.get(edge.source);
			const targetNode = nodeMap.get(edge.target);

			// Error 1: File Input -> Text Variable
			if (
				sourceNode?.type === "customInput" &&
				targetNode?.type === "text"
			) {
				if (sourceNode.data.inputType === "File") {
					return toast.error("Type Error", {
						description: `Invalid Connection: You connected a "File" input (Node: ${sourceNode.data.inputName || sourceNode.id}) directly into a Text Node. Text variables require Text strings, not Files!`,
					});
				}
			}

			// Error 2: Text Input -> File Output
			if (
				sourceNode?.type === "customInput" &&
				targetNode?.type === "customOutput"
			) {
				if (
					sourceNode.data.inputType === "Text" &&
					targetNode.data.outputType === "File"
				) {
					return toast.error("Type Error", {
						description: `Invalid Connection: You connected a "Text" input directly into a "File/Image" output. Type mismatch.`,
					});
				}
			}
		}
		// -------------------------

		try {
			const payload = {
				nodes: nodes.map(({ id, type, position, data }) => ({
					id,
					type,
					position,
					data,
				})),
				edges: edges.map(
					({ id, source, target, sourceHandle, targetHandle }) => ({
						id,
						source,
						target,
						sourceHandle,
						targetHandle,
					}),
				),
			};

			const raw = await http.post("/pipelines/parse", payload);
			const result = PipelineParseResponseSchema.parse(raw);

			if (!result.is_dag) {
				toast.warning("Pipeline Submitted", {
					description: `Nodes: ${result.num_nodes} · Edges: ${result.num_edges} · WARNING: Pipeline is NOT a valid DAG (contains cycles).`,
				});
			} else {
				toast.success("Pipeline Submitted Successfully", {
					description: `Nodes: ${result.num_nodes} · Edges: ${result.num_edges} · Valid DAG ✓`,
				});
			}
		} catch (err) {
			toast.error("Failed to analyze pipeline", {
				description:
					err instanceof Error ? err.message : "Unknown error",
			});
		}
	};

	return (
		<div className="flex items-center justify-center py-3 border-t border-zinc-800/80 bg-zinc-950/90 backdrop-blur-sm">
			<button
				onClick={handleSubmit}
				className="px-6 py-2 bg-indigo-600 text-white text-sm font-semibold rounded-md hover:bg-indigo-500 transition-colors active:scale-[0.98]">
				Submit Pipeline
			</button>
		</div>
	);
}
