// import { MongoClient } from "mongodb";

// const uri = process.env.MONGODB_URI;
// let client;
// let clientPromise;

// if(!uri){
//     throw new Error('Please define the MONGODB_URI environment variable inside .env file');
// }
// if(process.env.NODE_ENV === "development"){
//     if(!global._mongoClientPromise){
//         client = new MongoClient(uri);
//         global._mongoClientPromise = client.connect();
//     }
//     clientPromise = global._mongoClientPromise;
// }
// else{
//     client = new MongoClient(uri);
//     clientPromise = client.connect();
// }
// export default clientPromise;




import { MongoClient } from "mongodb";
const uri = process.env.MONGODB_URI;

if (!uri) {
    throw new Error("Please define the MONGODB_URI environment variable");
}

let client;
let clientPromise;

if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
        client = new MongoClient(uri);
        global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
} else {
    client = new MongoClient(uri);
    clientPromise = client.connect();
}


async function getDB() {
    const client = await clientPromise;
    return client.db("bizviz");
}

export async function getVenueById(venueId) {
    const db = await getDB();
    console.log("connected to db getvanueId ✅")
    return db.collection("venues").findOne({ venueId });
}
export async function getVenueMetrics(venueId) {
    const db = await getDB();
    console.log("connected to db getvenuemetrics✅")
    return db
        .collection("venue_metrics")
        .find({ venueId })
        .sort({ date: -1 })
        .toArray();
}

export default clientPromise;
