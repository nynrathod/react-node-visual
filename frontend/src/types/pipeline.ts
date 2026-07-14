import { z } from "zod";

// Schemas for pipeline data sent to / received from the backend

export const PipelineNodeSchema = z.object({
	id: z.string(),
	type: z.string().optional(),
	position: z.object({ x: z.number(), y: z.number() }),
	data: z.record(z.unknown()),
});

export const PipelineEdgeSchema = z.object({
	id: z.string(),
	source: z.string(),
	target: z.string(),
	sourceHandle: z.string().nullable().optional(),
	targetHandle: z.string().nullable().optional(),
});

export const PipelinePayloadSchema = z.object({
	nodes: z.array(PipelineNodeSchema),
	edges: z.array(PipelineEdgeSchema),
});

export const PipelineParseResponseSchema = z.object({
	num_nodes: z.number(),
	num_edges: z.number(),
	is_dag: z.boolean(),
});

export type PipelineNode = z.infer<typeof PipelineNodeSchema>;
export type PipelineEdge = z.infer<typeof PipelineEdgeSchema>;
export type PipelinePayload = z.infer<typeof PipelinePayloadSchema>;
export type PipelineParseResponse = z.infer<typeof PipelineParseResponseSchema>;
