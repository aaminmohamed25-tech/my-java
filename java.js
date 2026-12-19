

// // Q1
// {
//   const student = { name: "Ali", age: 20, major: "Computer Science", grade: "B" };
//   console.log("Name:", student.name);
//   console.log("Age:", student.age);
//   console.log("Major:", student.major);
//   console.log("Grade:", student.grade);
// }

// // Q2
// {
//   const car = { brand: "Toyota", model: "Corolla", color: "Blue", year: 2023 };
//   console.log("Brand:", car.brand);
//   console.log("Model:", car.model);
// }

// // Q3
// {
//   const book = {
//     title: "The Great Gatsby",
//     author: "F. Scott Fitzgerald",
//     pages: 180,
//     genre: "Fiction",
//   };
//   console.log("Title:", book["title"]);
//   console.log("Author:", book["author"]);
// }

// // Q4
// {
//   const student = { name: "Ali", age: 20, major: "Computer Science", grade: "B" };
//   student.age = 21;
//   student.grade = "A";
//   console.log(student);
// }

// // Q5
// {
//   const customer = { name: "Hodan", phone: "0612345678", city: "Mogadishu" };
//   customer["city"] = "Hargeisa";
//   console.log(customer);
// }

// // Q6
// {
//   const student = { name: "Amina", major: "Data Science" };
//   student.nationality = "Somali";
//   student["phoneNumber"] = "0615555555";
//   console.log(student);
// }

// // Q7
// {
//   const student = {
//     name: "Ahmed",
//     age: 22,
//     major: "Information Technology",
//     greet() {
//       console.log("Hello, my name is " + this.name);
//     },
//   };
//   student.greet();
// }

// // Q8
// {
//   const bankAccount = {
//     holderName: "Mohamed",
//     balance: 2500,
//     showBalance() {
//       console.log(`Holder: ${this.holderName}, Balance: $${this.balance}`);
//     },
//   };
//   bankAccount.showBalance();
// }

// // Q9
// {
//   const product = {
//     name: "Laptop",
//     price: 750,
//     quantity: 10,
//     calculateTotal() {
//       return this.price * this.quantity;
//     },
//   };
//   console.log("Total value:", product.calculateTotal());
// }

// // Q10
// {
//   const employee = {
//     name: "Fatima",
//     position: "Developer",
//     department: "IT",
//     salary: 900,
//   };
//   for (let key in employee) {
//     console.log(key + ": " + employee[key]);
//   }
// }

// // Q11
// {
//   const student = { name: "Hassan", age: 21, major: "Computer Science", grade: "A" };
//   console.log(Object.keys(student));
//   Object.keys(student).forEach((key) => console.log(key));
// }

// // Q12
// {
//   const student = { name: "Maryan", age: 20, major: "Data Science", grade: "B" };
//   console.log(Object.values(student));
//   Object.values(student).forEach((value) => console.log(value));
// }

// // Q13
// {
//   const product = { name: "Phone", price: 350, category: "Electronics", stock: 20 };
//   for (const [key, value] of Object.entries(product)) {
//     console.log(`${key}: ${value}`);
//   }
// }

// // Q14
// {
//   const student = {
//     name: "Ahmed",
//     age: 21,
//     major: "Computer Science",
//     courses: ["JavaScript", "Python", "SQL"],
//   };
//   console.log("Name:", student.name);
//   console.log("Courses:", student.courses.join(", "));
// }

// // Q15
// {
//   const employee = {
//     name: "Hodan",
//     position: "Data Analyst",
//     skills: ["Python", "SQL", "Excel", "Power BI"],
//   };
//   console.log("Name:", employee.name);
//   console.log("Skills:", employee.skills.join(", "));
// }

// // Q16
// {
//   const restaurant = {
//     name: "Hodan Restaurant",
//     location: "Mogadishu",
//     menu: ["Rice", "Pasta", "Chicken", "Fish"],
//   };
//   console.log("Restaurant:", restaurant.name);
//   console.log("First item:", restaurant.menu[0]);
//   console.log("Last item:", restaurant.menu[restaurant.menu.length - 1]);
// }

// // Q17
// {
//   const student = {
//     name: "Amina",
//     courses: ["Statistics", "Python", "Machine Learning", "Database"],
//   };
//   student.courses.push("NLP");
//   student.courses[student.courses.indexOf("Database")] = "SQL";
//   console.log(student);
// }

// // Q18
// {
//   const student = {
//     name: "Abdullahi",
//     address: { city: "Mogadishu", district: "Hodan", street: "Makaar" },
//   };
//   console.log("Name:", student.name);
//   console.log("City:", student.address.city);
// }

// // Q19
// {
//   const customer = {
//     name: "Khadra",
//     account: { accountNumber: "ACC5001", accountType: "Savings", balance: 3200 },
//   };
//   console.log("Name:", customer.name);
//   console.log("Account balance:", customer.account.balance);
// }

// // Q20
// {
//   const employee = {
//     name: "Hassan",
//     position: "IT Manager",
//     contact: { phone: "0611122334", email: "hassan@company.com" },
//   };
//   employee.contact.phone = "0619998877";
//   console.log("Updated contact:", employee.contact);
// }

// // Q21
// {
//   const student = {
//     name: "Mohamed",
//     studentId: "S001",
//     courses: ["JavaScript", "Database", "Networking"],
//     address: { city: "Mogadishu", district: "Wadajir" },
//   };
//   console.log("Name:", student.name);
//   console.log("Second course:", student.courses[1]);
//   console.log("City:", student.address.city);
// }

// // Q22
// {
//   const product = {
//     name: "Laptop",
//     price: 900,
//     features: ["8GB RAM", "256GB SSD", "Core i5"],
//     supplier: { name: "SomTech", country: "Somalia" },
//   };
//   console.log("Product:", product.name);
//   console.log("Features:", product.features.join(", "));
//   console.log("Supplier:", product.supplier.name);
// }

// // Q23
// {
//   function Student(name, age, major) {
//     this.name = name;
//     this.age = age;
//     this.major = major;
//   }
//   const student1 = new Student("Ali", 20, "Computer Science");
//   const student2 = new Student("Amina", 22, "Data Science");

//   console.log(student1);
//   console.log(student2);
//   console.log(student1.name, "|", student2.name);
// }

// // Q24
// {
//   class Car {
//     constructor(brand, year) {
//       this.brand = brand;
//       this.year = year;
//     }
//     showInfo() {
//       console.log(`Brand: ${this.brand}, Year: ${this.year}`);
//     }
//   }
//   const car1 = new Car("Toyota", 2022);
//   const car2 = new Car("BMW", 2024);
//   car1.showInfo();
//   car2.showInfo();
// }

// // Q25
{
  const jsonString =
    '{"name":"Ahmed","age":21,"major":"Computer Science","courses":["JavaScript","Python","SQL"]}';

  const student = JSON.parse(jsonString);
  console.log("Name:", student.name);
  console.log("Courses:", student.courses.join(", "));

  student.university = "Jamhuriya University";

  const updatedJson = JSON.stringify(student);
  console.log("Updated JSON:", updatedJson);
}