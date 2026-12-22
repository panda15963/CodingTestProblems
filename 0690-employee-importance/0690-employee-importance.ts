/**
 * Definition for Employee.
 * class Employee {
 *     id: number
 *     importance: number
 *     subordinates: number[]
 *     constructor(id: number, importance: number, subordinates: number[]) {
 *         this.id = (id === undefined) ? 0 : id;
 *         this.importance = (importance === undefined) ? 0 : importance;
 *         this.subordinates = (subordinates === undefined) ? [] : subordinates;
 *     }
 * }
 */

/**
 * Calculates the total importance value of an employee and all their subordinates
 * @param employees - Array of all employees in the organization
 * @param id - The ID of the employee whose total importance needs to be calculated
 * @returns The sum of importance values for the employee and all subordinates
 */
function getImportance(employees: Employee[], id: number): number {
    // Create a map for O(1) employee lookup by ID
    const employeeMap = new Map<number, Employee>();
  
    // Populate the map with all employees
    for (const employee of employees) {
        employeeMap.set(employee.id, employee);
    }
  
    /**
     * Depth-first search to calculate total importance
     * @param employeeId - Current employee ID being processed
     * @returns Total importance of the employee and all subordinates
     */
    const calculateTotalImportance = (employeeId: number): number => {
        // Get the current employee from the map
        const currentEmployee = employeeMap.get(employeeId)!;
      
        // Start with the current employee's importance value
        let totalImportance = currentEmployee.importance;
      
        // Recursively add importance of all subordinates
        for (const subordinateId of currentEmployee.subordinates) {
            totalImportance += calculateTotalImportance(subordinateId);
        }
      
        return totalImportance;
    };
  
    // Start DFS from the given employee ID
    return calculateTotalImportance(id);
}
