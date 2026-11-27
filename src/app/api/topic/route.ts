import { tutorTopic } from "@/lib/agent/tutor";
import { route } from "@/lib/route";
import { TopicInput } from "@/lib/schemas";

export const maxDuration = 60;
export const POST = route(TopicInput, 10, async (input) => tutorTopic({ ...input, excerpts: [] }));
