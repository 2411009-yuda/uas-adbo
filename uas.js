// ===============================
// Class GuitarSpec
// ===============================
class GuitarSpec {
  constructor(builder, model, type, backWood, topWood) {
    this.builder = builder;
    this.model = model;
    this.type = type;
    this.backWood = backWood;
    this.topWood = topWood;
  }

  getBuilder() {
    return this.builder;
  }

  getModel() {
    return this.model;
  }

  getType() {
    return this.type;
  }

  getBackWood() {
    return this.backWood;
  }

  getTopWood() {
    return this.topWood;
  }
}


// ===============================
// Class Guitar
// ===============================
class Guitar {
  constructor(serialNumber, price, spec) {
    this.serialNumber = serialNumber;
    this.price = price;
    this.spec = spec;
  }

  getSerialNumber() {
    return this.serialNumber;
  }

  getPrice() {
    return this.price;
  }

  setPrice(newPrice) {
    this.price = newPrice;
  }

  getSpec() {
    return this.spec;
  }
}


// ===============================
// Contoh 1 Data Guitar
// ===============================
const guitar = new Guitar(
  "A123",
  1500,
  new GuitarSpec(
    "Fender",
    "Stratocaster",
    "Electric",
    "Mahogany",
    "Maple"
  )
);

// Contoh akses data
console.log("Serial Number:", guitar.getSerialNumber());
console.log("Price:", guitar.getPrice());
console.log("Builder:", guitar.getSpec().getBuilder());
console.log("Model:", guitar.getSpec().getModel());
console.log("Type:", guitar.getSpec().getType());
console.log("Back Wood:", guitar.getSpec().getBackWood());
console.log("Top Wood:", guitar.getSpec().getTopWood());
