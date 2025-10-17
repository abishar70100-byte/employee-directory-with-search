<!DOCTYPE html>
<html lang="en" ng-app="employeeApp">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Employee Directory</title>
  <script src="https://ajax.googleapis.com/ajax/libs/angularjs/1.8.2/angular.min.js"></script>
  <script src="app.js"></script>
  <style>
    body { font-family: Arial, sans-serif; background-color: #f5f6fa; padding: 40px; }
    h2 { text-align: center; color: #333; }
    input { display: block; margin: 20px auto; padding: 10px; width: 300px; border: 1px solid #ccc; border-radius: 5px; }
    table { width: 90%; margin: auto; border-collapse: collapse; background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,0.1); }
    th, td { border: 1px solid #ddd; padding: 12px; text-align: left; }
    th { background-color: #4CAF50; color: white; }
    tr:hover { background-color: #f1f1f1; }
    .pagination { text-align: center; margin-top: 20px; }
    button { margin: 5px; padding: 8px 15px; border: none; border-radius: 5px; background-color: #4CAF50; color: white; cursor: pointer; }
    button:disabled { background-color: #aaa; cursor: not-allowed; }
    .form-container { width:50%; margin:30px auto; padding:20px; background:#fff; border-radius:10px; box-shadow:0 2px 10px rgba(0,0,0,0.1); }
  </style>
</head>

<body ng-controller="EmployeeController">
  <h2>Employee Directory</h2>

  <!-- Search -->
  <input type="text" ng-model="searchText" placeholder="Search employee by name, department, or position...">

  <!-- Employee Table -->
  <table>
    <tr>
      <th>ID</th>
      <th>Name</th>
      <th>Department</th>
      <th>Position</th>
      <th>Salary</th>
      <th>Actions</th>
    </tr>
    <tr ng-repeat="emp in employees | customSearch:searchText | limitTo: pageSize : (currentPage - 1) * pageSize">
      <td>{{emp.id}}</td>
      <td>
        <span ng-hide="emp.editing">{{emp.name}}</span>
        <input type="text" ng-model="emp.name" ng-show="emp.editing">
      </td>
      <td>
        <span ng-hide="emp.editing">{{emp.department}}</span>
        <input type="text" ng-model="emp.department" ng-show="emp.editing">
      </td>
      <td>
        <span ng-hide="emp.editing">{{emp.position}}</span>
        <input type="text" ng-model="emp.position" ng-show="emp.editing">
      </td>
      <td>
        <span ng-hide="emp.editing">{{emp.salary}}</span>
        <input type="number" ng-model="emp.salary" ng-show="emp.editing">
      </td>
      <td>
        <button ng-hide="emp.editing" ng-click="editEmployee(emp)">Edit</button>
        <button ng-show="emp.editing" ng-click="saveEmployee(emp)">Save</button>
        <button ng-click="deleteEmployee(emp)">Delete</button>
      </td>
    </tr>
  </table>

  <!-- Pagination -->
  <div class="pagination">
    <button ng-disabled="currentPage == 1" ng-click="prevPage()">Prev</button>
    <span>Page {{currentPage}} of {{totalPages()}}</span>
    <button ng-disabled="currentPage >= totalPages()" ng-click="nextPage()">Next</button>
  </div>

  <!-- Add Employee Form -->
  <div class="form-container">
    <h3 style="text-align:center;">Add New Employee</h3>
    <form ng-submit="addEmployee()">
      <input type="number" ng-model="newEmployee.id" placeholder="Employee ID" required>
      <input type="text" ng-model="newEmployee.name" placeholder="Employee Name" required>
      <input type="text" ng-model="newEmployee.department" placeholder="Department" required>
      <input type="text" ng-model="newEmployee.position" placeholder="Position" required>
      <input type="number" ng-model="newEmployee.salary" placeholder="Salary" required>
      <button type="submit">Add Employee</button>
    </form>
  </div>
</body>
</html>
