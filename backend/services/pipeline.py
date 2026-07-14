from collections import defaultdict, deque


def check_dag(node_ids: list[str], edges: list[tuple[str, str]]) -> bool:
    """Check if the graph forms a DAG using Kahn's algorithm (topological sort)."""
    if not node_ids:
        return True

    in_degree: dict[str, int] = {nid: 0 for nid in node_ids}
    adj: dict[str, list[str]] = defaultdict(list)

    for src, tgt in edges:
        adj[src].append(tgt)
        if tgt in in_degree:
            in_degree[tgt] += 1

    queue = deque(nid for nid, deg in in_degree.items() if deg == 0)
    visited = 0

    while queue:
        node = queue.popleft()
        visited += 1
        for neighbor in adj[node]:
            if neighbor in in_degree:
                in_degree[neighbor] -= 1
                if in_degree[neighbor] == 0:
                    queue.append(neighbor)

    return visited == len(node_ids)
