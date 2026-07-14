import { Toaster } from "sonner";
import { PipelineToolbar } from "./components/ui/Toolbar";
import { PipelineCanvas } from "./components/pipeline/PipelineCanvas";
import { SubmitButton } from "./components/ui/SubmitButton";

export default function App() {
	return (
		<div className="h-screen flex flex-col bg-zinc-950 text-zinc-100">
			<PipelineToolbar />
			<PipelineCanvas />
			<SubmitButton />
			<Toaster theme="dark" position="top-right" richColors />
		</div>
	);
}
