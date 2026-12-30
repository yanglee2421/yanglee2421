import MDBReader from "mdb-reader";
import fs from "node:fs";

const DB_PATH = "D:\\database\\data-bug\\local.mdb";
const buffer = fs.readFileSync(DB_PATH);
const reader = new MDBReader(buffer, { password: "Joney" });
const tableNames = reader.getTableNames();
const table = reader.getTable("detections");
const colNames = table.getColumnNames();
const data = table.getData();
const detectors = reader.getTable("detectors");
const detector = detectors.getData().at(0);

console.log(tableNames);
console.log(colNames);
console.log(data.splice(0, 1));
console.log(detector);
