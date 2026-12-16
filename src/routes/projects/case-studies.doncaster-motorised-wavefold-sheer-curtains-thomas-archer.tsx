import { createFileRoute, redirect } from "@tanstack/react-router";

// The client corrected this project's suburb from Doncaster to Highett.
export const Route = createFileRoute("/projects/case-studies/doncaster-motorised-wavefold-sheer-curtains-thomas-archer")({
  beforeLoad: () => {
    throw redirect({
      to: "/projects/case-studies/$id",
      params: { id: "highett-motorised-wavefold-sheer-curtains-thomas-archer" },
      statusCode: 301,
    });
  },
});
