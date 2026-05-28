import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { useTheme } from "@/components/ui/theme-provider";
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  ReactFlow,
  type Edge,
  type Node as FlowNode,
  type OnConnect,
  type OnEdgesChange,
  type OnNodesChange,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { type CSSProperties, useEffect, useMemo, useState } from "react";
const initialNodes: FlowNode[] = [
  {
    id: "1",
    type: "default",
    position: { x: 100, y: 100 },
    data: { label: "My App" },
  },
];

const initialEdges = [
  {
    id: "e1-e2",
    source: "1",
    target: "2",
    type: "default",
  },
];

const Workspace = () => {
  const { theme } = useTheme();
  const [maxId, setMaxId] = useState<number>(2);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [nodes, setNodes] = useState<FlowNode[]>(initialNodes);
  const [edges, setEdges] = useState<Edge[]>(initialEdges);
  const [snpToGrid, setSnpToGrid] = useState<boolean>(false);

  const selectedNode = useMemo(
    () => nodes.find((node) => node.id === selectedNodeId) ?? null,
    [nodes, selectedNodeId],
  );

  useEffect(() => {
    const onDeleteSelectedNode = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isEditing =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if (event.key !== "Delete" || !selectedNodeId || isEditing) {
        return;
      }

      setNodes((nds) => nds.filter((node) => node.id !== selectedNodeId));
      setEdges((edgs) =>
        edgs.filter(
          (edge) =>
            edge.source !== selectedNodeId && edge.target !== selectedNodeId,
        ),
      );
      setSelectedNodeId(null);
    };

    window.addEventListener("keydown", onDeleteSelectedNode);

    return () => {
      window.removeEventListener("keydown", onDeleteSelectedNode);
    };
  }, [selectedNodeId]);

  const onNodesChange: OnNodesChange = (changes) => {
    setNodes((nds) => applyNodeChanges(changes, nds));
  };

  const onEdgesChange: OnEdgesChange = (changes) => {
    setEdges((edgs) => applyEdgeChanges(changes, edgs));
  };

  const onConnect: OnConnect = (connection) => {
    setEdges((edg) => addEdge(connection, edg));
  };

  const deleteSelectedNode = () => {
    if (!selectedNodeId) {
      return;
    }

    setNodes((nds) => nds.filter((node) => node.id !== selectedNodeId));
    setEdges((edgs) =>
      edgs.filter(
        (edge) => edge.source !== selectedNodeId && edge.target !== selectedNodeId,
      ),
    );
    setSelectedNodeId(null);
  };

  const updateSelectedNode = (updates: Partial<FlowNode>) => {
    if (!selectedNodeId) {
      return;
    }

    setNodes((nds) =>
      nds.map((node) =>
        node.id === selectedNodeId ? { ...node, ...updates } : node,
      ),
    );
  };

  const updateSelectedNodeData = (data: Partial<FlowNode["data"]>) => {
    if (!selectedNodeId) {
      return;
    }

    setNodes((nds) =>
      nds.map((node) =>
        node.id === selectedNodeId
          ? { ...node, data: { ...node.data, ...data } }
          : node,
      ),
    );
  };

  const updateSelectedNodePosition = (axis: "x" | "y", value: string) => {
    if (!selectedNode) {
      return;
    }

    const nextValue = Number(value);

    if (Number.isNaN(nextValue)) {
      return;
    }

    updateSelectedNode({
      position: {
        ...selectedNode.position,
        [axis]: nextValue,
      },
    });
  };

  const updateSelectedNodeStyle = (style: CSSProperties) => {
    if (!selectedNode) {
      return;
    }

    updateSelectedNode({
      style: {
        ...selectedNode.style,
        ...style,
      },
    });
  };

  const duplicateSelectedNode = () => {
    if (!selectedNode) {
      return;
    }

    const newNode: FlowNode = {
      ...selectedNode,
      id: maxId.toString(),
      selected: false,
      position: {
        x: selectedNode.position.x + 40,
        y: selectedNode.position.y + 40,
      },
      data: {
        ...selectedNode.data,
        label: `${selectedNode.data.label ?? "Node"} copy`,
      },
    };

    setNodes((nds) => [...nds, newNode]);
    setSelectedNodeId(newNode.id);
    setMaxId(maxId + 1);
  };

  const addNewNode = (nodeName: string) => {
    {
      if (nodeName == "") {
        alert("please enter node name");
        return;
      }

      const NewNode: FlowNode = {
        id: maxId.toString(),
        type: "default",
        position: { x: 350, y: 200 },
        data: { label: nodeName },
      };
      setNodes((nds) => [...nds, NewNode]);
      setMaxId(maxId + 1);
    }
  };

  return (
    <div className="relative h-svh w-full">
      <div className="h-full w-full">
        <ReactFlow
          colorMode={theme}
          snapGrid={[20, 20]}
          nodes={nodes}
          edges={edges}
          snapToGrid={snpToGrid}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onConnect={onConnect}
          onNodeClick={(_, node) => setSelectedNodeId(node.id)}
          onPaneClick={() => setSelectedNodeId(null)}
          onEdgeClick={(_, edg) => {
            const foundEdge: Edge = edges.filter((x) => x.id === edg.id)[0];
            setEdges((prev) => [...prev, foundEdge]);
          }}
          onNodeDoubleClick={() => {
            addNewNode("new node");
          }}
        >
          <Background />
          <Controls />
        </ReactFlow>
      </div>

      <aside className="absolute right-3 top-3 z-10 flex max-h-[calc(100svh-1.5rem)] w-80 flex-col overflow-hidden rounded-lg border border-border bg-background/95 shadow-lg backdrop-blur">
        <div className="space-y-1 p-4">
          <h2 className="font-heading text-lg font-semibold">Properties</h2>
          <p className="text-sm text-muted-foreground">
            {selectedNode
              ? `Editing node ${selectedNode.id}`
              : "Select a node to edit its settings."}
          </p>
        </div>

        <Separator />

        <div className="flex-1 space-y-5 overflow-y-auto p-4">
          <section className="space-y-3">
            <div className="flex flex-row space-y-2">
              <Field orientation="horizontal">
                <Checkbox
                  id="snap-to-grid"
                  checked={snpToGrid}
                  onCheckedChange={(c) => {
                    setSnpToGrid(c ? true : false);
                  }}
                />
                <FieldLabel htmlFor="snap-to-grid">Snap To Grid</FieldLabel>
              </Field>
            </div>
          </section>

          <Separator />

          <section className="space-y-3">
            <h3 className="text-sm font-medium">Node</h3>
            <div className="space-y-2">
              <Label htmlFor="node-label">Label</Label>
              <Input
                id="node-label"
                disabled={!selectedNode}
                value={String(selectedNode?.data.label ?? "")}
                onChange={(event) =>
                  updateSelectedNodeData({ label: event.target.value })
                }
                placeholder="Node label"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="node-x">X</Label>
                <Input
                  id="node-x"
                  disabled={!selectedNode}
                  type="number"
                  value={selectedNode?.position.x ?? ""}
                  onChange={(event) =>
                    updateSelectedNodePosition("x", event.target.value)
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="node-y">Y</Label>
                <Input
                  id="node-y"
                  disabled={!selectedNode}
                  type="number"
                  value={selectedNode?.position.y ?? ""}
                  onChange={(event) =>
                    updateSelectedNodePosition("y", event.target.value)
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                disabled={!selectedNode}
                variant="outline"
                onClick={duplicateSelectedNode}
              >
                Duplicate
              </Button>
              <Button
                disabled={!selectedNode}
                variant="destructive"
                onClick={deleteSelectedNode}
              >
                Delete
              </Button>
            </div>
          </section>

          <Separator />

          <section className="space-y-3">
            <h3 className="text-sm font-medium">Style</h3>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="node-fill">Fill</Label>
                <Input
                  id="node-fill"
                  disabled={!selectedNode}
                  type="color"
                  value={String(selectedNode?.style?.backgroundColor ?? "#ffffff")}
                  onChange={(event) =>
                    updateSelectedNodeStyle({
                      backgroundColor: event.target.value,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="node-color">Text</Label>
                <Input
                  id="node-color"
                  disabled={!selectedNode}
                  type="color"
                  value={String(selectedNode?.style?.color ?? "#111111")}
                  onChange={(event) =>
                    updateSelectedNodeStyle({ color: event.target.value })
                  }
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-2">
                <Label htmlFor="node-width">Width</Label>
                <Input
                  id="node-width"
                  disabled={!selectedNode}
                  type="number"
                  value={Number(selectedNode?.style?.width ?? "")}
                  onChange={(event) =>
                    updateSelectedNodeStyle({
                      width: event.target.value
                        ? Number(event.target.value)
                        : undefined,
                    })
                  }
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="node-height">Height</Label>
                <Input
                  id="node-height"
                  disabled={!selectedNode}
                  type="number"
                  value={Number(selectedNode?.style?.height ?? "")}
                  onChange={(event) =>
                    updateSelectedNodeStyle({
                      height: event.target.value
                        ? Number(event.target.value)
                        : undefined,
                    })
                  }
                />
              </div>
            </div>
          </section>

          <Separator />

          <section className="space-y-3">
            <h3 className="text-sm font-medium">Flow</h3>
            <Field orientation="horizontal">
              <Checkbox
                id="node-draggable"
                disabled={!selectedNode}
                checked={selectedNode?.draggable ?? true}
                onCheckedChange={(checked) =>
                  updateSelectedNode({ draggable: checked === true })
                }
              />
              <FieldLabel htmlFor="node-draggable">Draggable</FieldLabel>
            </Field>
            <Field orientation="horizontal">
              <Checkbox
                id="node-hidden"
                disabled={!selectedNode}
                checked={selectedNode?.hidden ?? false}
                onCheckedChange={(checked) =>
                  updateSelectedNode({ hidden: checked === true })
                }
              />
              <FieldLabel htmlFor="node-hidden">Hidden</FieldLabel>
            </Field>
          </section>
        </div>
      </aside>
    </div>
  );
};

export default Workspace;
