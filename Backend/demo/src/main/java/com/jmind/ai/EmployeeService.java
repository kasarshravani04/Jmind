package com.jmind.ai;

import org.springframework.ai.tool.annotation.Tool;
import org.springframework.stereotype.Service;

import java.util.Optional;

@Service
public class EmployeeService {

    private final EmployeeRepository employeeRepository;

    // Injecting the database repository
    public EmployeeService(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Tool(description = "Get the remaining sick leave balance for a given employee name")
    public String getSickLeaveBalance(String employeeName) {
        Optional<Employee> employee = employeeRepository.findByNameIgnoreCase(employeeName.trim());

        if (employee.isPresent()) {
            return "Employee " + employeeName + " has " + employee.get().getSickLeaves() + " days of sick leave remaining.";
        } else {
            return "Employee " + employeeName + " not found in the company database.";
        }
    }
}