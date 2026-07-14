from fastapi import APIRouter
from schemas.pipeline import PipelinePayload, PipelineParseResponse
from services.pipeline import check_dag

router = APIRouter(prefix="/pipelines", tags=["pipelines"])


@router.post("/parse", response_model=PipelineParseResponse)
def parse_pipeline(payload: PipelinePayload) -> PipelineParseResponse:
    node_ids = [n.id for n in payload.nodes]
    edge_pairs = [(e.source, e.target) for e in payload.edges]

    return PipelineParseResponse(
        num_nodes=len(payload.nodes),
        num_edges=len(payload.edges),
        is_dag=check_dag(node_ids, edge_pairs),
    )
