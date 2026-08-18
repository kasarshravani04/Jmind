package com.jmind.ai;

import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final EmployeeRepository employeeRepository;

    public DataSeeder(EmployeeRepository employeeRepository) {
        this.employeeRepository = employeeRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        // Automatically insert these employees if the database is empty
        if (employeeRepository.count() == 0) {
            employeeRepository.save(new Employee("Alice", 8));
            employeeRepository.save(new Employee("John", 12));
            employeeRepository.save(new Employee("Sarah", 15));
            System.out.println("✅ Sample employees automatically added to the MySQL database!");
        }
    }
}