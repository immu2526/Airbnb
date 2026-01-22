const mongoose = require("mongoose");
const bulkData = require("./init.js");
const Listing = require("../model/list.js");
async function main() {
  await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}

main()
  .then((res) => console.log("Mongo Connected"))
  .catch((err) => console.log(err));

let initDB = async () => {
  await Listing.deleteMany({});

  // bulkData.data=bulkData.data({...bulkData.data})

  bulkData.data = bulkData.data.map((obj) => ({
    ...obj,
    owner: "696d1e0f8430d5e62e4e8f08",
  }));

  await Listing.insertMany(bulkData.data);
  console.log("data was inilialize");
};

initDB()
  .then((res) => console.log("done data"))
  .catch((err) => console.log(err));
