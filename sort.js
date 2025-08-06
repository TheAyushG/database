db.inventory.insertMany([
  {
    item: "notebook",
    qty: 40,
    price: 99,
    tags: ["office", "writing"],
    size: { h: 11, w: 8.5, uom: "in" },
    status: "A"
  },
  {
    item: "mouse",
    qty: 25,
    price: 499,
    tags: ["electronics", "computer"],
    size: { h: 2, w: 4, uom: "in" },
    status: "A"
  },
  {
    item: "keyboard",
    qty: 30,
    price: 699,
    tags: ["electronics", "computer"],
    size: { h: 1.5, w: 18, uom: "in" },
    status: "A"
  },
  {
    item: "bottle",
    qty: 50,
    price: 149,
    tags: ["kitchen", "plastic"],
    size: { h: 10, w: 3, uom: "in" },
    status: "B"
  },
  {
    item: "pen",
    qty: 100,
    price: 10,
    tags: ["office", "writing"],
    size: { h: 5.5, w: 0.5, uom: "in" },
    status: "A"
  }
])


db.inventory.find().sort({qty: -1}) //decresing order by qty
db.inventory.find().sort({qty: 1}) //decresing order by qty

db.inventory.find().skip(1) //skips one document
db.inventory.find().skip(2) //skips first two documents

db.inventory.find().limit(1) //limits the number of documents returned
db.inventory.find().limit(2) //limits the number of documents returned