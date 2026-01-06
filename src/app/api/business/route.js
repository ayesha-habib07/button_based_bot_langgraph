import { NextResponse } from "next/server";
import { getVenueById, getVenueMetrics } from "../../../lib/mongodb";
import { businessGraph } from "../../../lib/graph";

export async function POST(req) {
    try {
        const { intent, questionType } = await req.json();

        const venueId = "RES_001";

        const venue = await getVenueById(venueId);
        console.log("VENUE FROM DB:", venue);
        const metrics = await getVenueMetrics(venueId);

        const output = await businessGraph.invoke({
            intent,
            questionType,
            venue,
            metrics
        });


        return NextResponse.json(output.result);
    } catch (error) {
        console.error("API error", error);

        return NextResponse.json(
            {
                insight: "System error",
                reasoning: error.message,
                recommendation: "Try again in a moment"
            },
            { status: 500 }
        )
    }

}