import { createFileRoute } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";

export const Route = createFileRoute("/")({
	component: HomeComponent,
});

function HomeComponent() {
	return (
		<div className="p-2">
			<ModeToggle />
			<h3>Welcome Home!</h3>
			<Button>Click Me</Button>
		</div>
	);
}
