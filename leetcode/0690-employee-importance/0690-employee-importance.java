/*
// Definition for Employee.
class Employee {
    public int id;
    public int importance;
    public List<Integer> subordinates;
};
*/

class Solution {
    // HashMap to store employee ID to Employee object mapping for O(1) lookup
    private final Map<Integer, Employee> employeeMap = new HashMap<>();

    /**
     * Calculates the total importance value of an employee and all their subordinates.
     * 
     * @param employees List of all employees in the organization
     * @param id The ID of the employee whose total importance needs to be calculated
     * @return The sum of importance values for the employee and all subordinates
     */
    public int getImportance(List<Employee> employees, int id) {
        // Build a map for quick employee lookup by ID
        for (Employee employee : employees) {
            employeeMap.put(employee.id, employee);
        }
      
        // Perform depth-first search starting from the target employee
        return calculateTotalImportance(id);
    }

    /**
     * Recursively calculates the importance sum using depth-first search.
     * 
     * @param employeeId The ID of the current employee being processed
     * @return The total importance value including this employee and all subordinates
     */
    private int calculateTotalImportance(int employeeId) {
        // Get the employee object from the map
        Employee currentEmployee = employeeMap.get(employeeId);
      
        // Initialize sum with current employee's importance
        int totalImportance = currentEmployee.importance;
      
        // Recursively add importance of all subordinates
        for (int subordinateId : currentEmployee.subordinates) {
            totalImportance += calculateTotalImportance(subordinateId);
        }
      
        return totalImportance;
    }
}
