const employees = [
  { id: 1, name: "Ahmed", department: "Sales", salary: 8500, experience: 5, performance: 4.7, isActive: true },
  { id: 2, name: "Sara", department: "Marketing", salary: 9200, experience: 8, performance: 4.2, isActive: false },
  { id: 3, name: "Omar", department: "IT", salary: 11500, experience: 6, performance: 4.9, isActive: true },
  { id: 4, name: "Laila", department: "Sales", salary: 7800, experience: 3, performance: 3.9, isActive: true },
  { id: 5, name: "Mostafa", department: "IT", salary: 14000, experience: 10, performance: 4.9, isActive: true },
  { id: 6, name: "Hoda", department: "HR", salary: 6800, experience: 2, performance: 4.3, isActive: true },
  { id: 7, name: "Khaled", department: "Marketing", salary: 10200, experience: 7, performance: 4.6, isActive: true },
  { id: 8, name: "Mona", department: "HR", salary: 8000, experience: 5, performance: 4.5, isActive: true },
];

// 1. استخدام filter لإظهار الموظفين النشيطين فقط
const activeEmployees = employees.filter(employee => employee.isActive);
console.log("الموظفون النشيطون:", activeEmployees);

// 2. من خلال نفس الفلترة، استخرج فقط الموظفين اللي أداؤهم (performance >= 4.5).
const highPerformingActiveEmployees = activeEmployees.filter(employee => employee.performance >= 4.5);
console.log("الموظفون النشيطون ذات الأداء العالي:", highPerformingActiveEmployees);

// 3. احسب متوسط الرواتب لهؤلاء الموظفين باستخدام reduce
const totalSalary = highPerformingActiveEmployees.reduce((sum, employee) => sum + employee.salary, 0);
const averageSalary = totalSalary / highPerformingActiveEmployees.length;
console.log("متوسط رواتب الموظفين النشيطين ذات الأداء العالي:", averageSalary);

// 4. استخدم map لعرض أسماء الموظفين + القسم + مرتبهم الجديد بعد زيادة 10%.
const employeeDetailsWithIncreasedSalary = highPerformingActiveEmployees.map(employee => ({
  name: employee.name,
  department: employee.department,
  newSalary: employee.salary * 1.10
}));
console.log("تفاصيل الموظفين النشيطين ذات الأداء العالي بمرتباتهم الجديدة:", employeeDetailsWithIncreasedSalary);

// 5. استخدم find لإيجاد الموظف الأعلى أداءً في الشركة.
const highestPerformingEmployee = employees.find((highest, current) => {
  return (highest.performance || 0) < current.performance ? current : highest;
}, {performance: -1}); // Start with a dummy employee with very low performance
console.log("الموظف الأعلى أداءً في الشركة:", highestPerformingEmployee);