import { createFileRoute } from "@tanstack/react-router";
import ZipScreensPage from "@/pages/ZipScreensPage";

export const Route = createFileRoute("/products/outdoor/zipscreens")({
  component: ZipScreensPage,
});
