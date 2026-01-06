import { NextResponse } from 'next/server';
import clientPromise from "../../../lib/mongodb";

export async function POST(req) {
    try {
        const { intentType, category, tags, location } = await req.json();
        const client = await clientPromise;
        const db = client.db("bizviz"); 
        console.log("connected to db in customer route✅", client.db);
        await db.collection("customer_intents").insertOne({
            intentType,
            category,
            tags,
            location,
            timestamp: new Date(),
        });
        const venues = await db.collection("venues")
            .find({
                $or: [
                    { tags: { $in: tags } },
                    { moodTags: { $in: tags } },
                    { actionTags: { $in: tags } }
                ],
                status: "active"
            })
            .sort({ liveTraffic: -1, popularityScore: -1 })
            .limit(10)
            .toArray();
        return NextResponse.json({ venues });

    } catch (error) {
        console.error("Customer API error", error);
        // return NextResponse.json({error:"Customer API failed"}, {status:500});

        return NextResponse.json(
      { venues: [], error: "Customer search failed" },
      { status: 500 }
    );
    }

}