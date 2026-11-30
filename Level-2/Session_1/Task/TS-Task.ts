type ItemID = number | string;

type ItemCategory = "electronics" | "books" | "personal";

enum ItemStatus {
  Lost = "Lost",
  Found = "Found",
  Returned = "Returned",
}


let itemName: string = "Laptop";
let itemId: ItemID = 101;

let teamName = "Campus Rescue";
let itemCount = 2;


interface LostItem {
  id: ItemID;
  name: string;
  category: ItemCategory;
  status: ItemStatus;
  description?: string;
  readonly reportedAt: Date;
}


const item1: LostItem = {
  id: 101,
  name: "Laptop",
  category: "electronics",
  status: ItemStatus.Lost,
  description: "Black laptop",
  reportedAt: new Date(),
};

const item2: LostItem = {
  id: "B102",
  name: "Math Book",
  category: "books",
  status: ItemStatus.Found,
  reportedAt: new Date(),
};

function reportItem(
  name: string,
  category: ItemCategory,
  id: ItemID,
  status: ItemStatus = ItemStatus.Lost,
): LostItem {
  return {
    id: id,
    name: name,
    category: category,
    status: status,
    reportedAt: new Date(),
  };
}

const item3 = reportItem("Phone", "electronics", 103);

const item4 = reportItem("Wallet", "personal", "W104", ItemStatus.Found);

function findItem(items: LostItem[], id: ItemID): LostItem | undefined {
  return items.find((item) => item.id === id);
}

const items: LostItem[] = [item1, item2, item3, item4];

console.log(findItem(items, 101));

const location: [string, number] = ["Science Building", 205];

console.log(location[0]);
console.log(location[1]);

function handleID(id: ItemID): void {
  if (typeof id === "number") {
    console.log(id.toFixed(0));
  } else {
    console.log(id.toUpperCase());
  }
}

handleID(101);
handleID("b102");



function wrapInResponse<T>(value: T): {
  success: boolean;
  data: T;
} {
  return {
    success: true,
    data: value,
  };
}


const response1 = wrapInResponse<LostItem>(item1);
const response2 = wrapInResponse<LostItem[]>(items);

console.log(response1);
console.log(response2);


const update: Partial<LostItem> = {
  status: ItemStatus.Returned,
};

function updateItem(item: LostItem, updates: Partial<LostItem>): LostItem {
  return {
    ...item,
    ...updates,
    reportedAt: item.reportedAt,
  };
}


const updatedItem = updateItem(item1, update);


console.log(updatedItem);

class RescueTeam {
  readonly teamName: string;
  private items: LostItem[] = [];

  constructor(teamName: string) {
    this.teamName = teamName;
  }

  addItem(item: LostItem): void {
    this.items.push(item);
  }

  displayItems(): void {
    console.log(this.items);
  }
}

const team = new RescueTeam("Campus Rescue");

team.addItem(updatedItem);
team.addItem(item2);
team.addItem(item3);
team.addItem(item4);

team.displayItems();

let externalReport: unknown = {
  name: "Keys",
  id: 105,
};

if (
  typeof externalReport === "object" &&
  externalReport !== null &&
  "name" in externalReport &&
  typeof externalReport.name === "string" &&
  "id" in externalReport &&
  (typeof externalReport.id === "number" ||
    typeof externalReport.id === "string")
) {
  console.log(externalReport.name);
  console.log(externalReport.id);
} else {
  console.log("Invalid report");
}

export {};
